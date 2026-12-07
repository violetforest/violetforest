import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SceneReady } from './ready'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { applyLegacyLighting, legacyIntensity, LEGACY_DECAY, rawColor } from './legacyLights'
import { IS_MOBILE, requestMotionPermission } from './mobile'

// React port of public/sludge-flower (2018): a hand holding a bouquet, lit
// by four orbiting coloured point lights, in front of a flowing noise
// shader wall. The camera drifts slightly with the pointer.

const BASE = `${import.meta.env.BASE_URL}sludge-flower/`

/** Files to fetch ahead of time when this page is up next. */
export const PRELOAD = [`${BASE}seamless5.png`, `${BASE}obj/hand.obj`, `${BASE}obj/bouquet.obj`]

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`

// On phones and tablets the sludge flows like a thick liquid and pours
// toward whichever way the device is tilted; the hand sways with the tilt
// too. On computers the piece is unchanged.

const uniformsGLSL = `
uniform sampler2D baseTexture;
uniform float baseSpeed;
uniform sampler2D noiseTexture;
uniform float noiseScale;
uniform float alpha;
uniform float time;
// Crop the texture to cover the screen instead of stretching it.
uniform vec2 uvScale;
uniform vec2 uvOffset;
varying vec2 vUv;
`

// The original: the noise texture warped by itself and drifting one way.
const desktopFragmentShader = uniformsGLSL + `
void main() {
  vec2 uv = vUv * uvScale + uvOffset;
  vec2 uvTimeShift = uv + vec2( -0.3, 1.5 ) * time * baseSpeed;
  vec4 noiseGeneratorTimeShift = texture2D( noiseTexture, uvTimeShift );
  vec2 uvNoiseTimeShift = uv + noiseScale * vec2( noiseGeneratorTimeShift.r, noiseGeneratorTimeShift.b );
  vec4 baseColor = texture2D( baseTexture, uvNoiseTimeShift );
  baseColor.a = alpha;
  gl_FragColor = baseColor;
}
`

// Sludge: three slow currents drifting in different directions, each one
// carried along by the one before it (domain warping), so the image folds,
// swirls and oozes like a thick liquid. Tilting pours it: `slosh` is how
// far it has poured, and the deeper currents are carried further than the
// surface, so it shears like liquid; `stir` (how fast it is pouring)
// churns it more.
const mobileFragmentShader = uniformsGLSL + `
uniform vec2 slosh;
uniform float stir;
vec2 current(vec2 uv, float scale, vec2 drift, float t) {
  return texture2D( noiseTexture, uv * scale + drift * t ).rb - 0.5;
}
void main() {
  vec2 uv = vUv * uvScale + uvOffset;
  float t = time * baseSpeed;
  vec2 a = current( uv - slosh * 0.5, 0.5, vec2( 0.6, 0.25 ), t );
  vec2 b = current( uv + a * 0.4 - slosh * 1.0, 0.8, vec2( -0.35, 0.5 ), t );
  vec2 c = current( uv + b * 0.4 - slosh * 1.5, 1.2, vec2( 0.2, -0.45 ), t );
  float churn = noiseScale * ( 1.0 + stir );
  vec2 flow = uv - slosh * 0.25 + churn * ( a * 0.6 + b * 0.45 + c * 0.3 );
  vec4 baseColor = texture2D( baseTexture, flow );
  baseColor.a = alpha;
  gl_FragColor = baseColor;
}
`

// The wall image is 1885x1060.
const TEX_ASPECT = 1885 / 1060
const WALL_Z = -800

function ShaderWall() {
  const noise = useLoader(THREE.TextureLoader, `${BASE}seamless5.png`)
  const meshRef = useRef<THREE.Mesh>(null)
  const { camera, size } = useThree()

  const material = useMemo(() => {
    noise.wrapS = noise.wrapT = THREE.RepeatWrapping
    noise.needsUpdate = true
    // In the original, baseTexture was never set, so the sampler read the
    // same texture unit as noiseTexture. Make that explicit.
    return new THREE.ShaderMaterial({
      uniforms: {
        uvScale: { value: new THREE.Vector2(1, 1) },
        uvOffset: { value: new THREE.Vector2(0, 0) },
        baseTexture: { value: noise },
        baseSpeed: { value: 0.05 },
        noiseTexture: { value: noise },
        noiseScale: { value: 0.5337 },
        alpha: { value: 1.0 },
        time: { value: 10.0 },
        slosh: { value: new THREE.Vector2() },
        stir: { value: 0 },
      },
      vertexShader,
      fragmentShader: IS_MOBILE ? mobileFragmentShader : desktopFragmentShader,
    })
  }, [noise])

  useEffect(() => () => material.dispose(), [material])

  // Fill the view at the wall's depth and crop the texture to cover it.
  useEffect(() => {
    const mesh = meshRef.current
    const cam = camera as THREE.PerspectiveCamera
    if (!mesh) return
    const distance = cam.position.z - WALL_Z
    const visHeight = 2 * distance * Math.tan((cam.fov * Math.PI) / 360)
    const visWidth = visHeight * (size.width / size.height)
    mesh.scale.set(visWidth, visHeight, 1)
    const planeAspect = visWidth / visHeight
    const u = material.uniforms
    if (planeAspect > TEX_ASPECT) u.uvScale.value.set(1, TEX_ASPECT / planeAspect)
    else u.uvScale.value.set(planeAspect / TEX_ASPECT, 1)
    u.uvOffset.value.set((1 - u.uvScale.value.x) / 2, (1 - u.uvScale.value.y) / 2)
  }, [camera, size, material])

  // Tilt pours the sludge, slowly, like something thick: the pour speed
  // eases toward the tilt, and the sludge moves by that speed.
  const tilt = useTilt()
  const pour = useRef(new THREE.Vector2())
  useFrame((_, delta) => {
    const { x, y } = tilt.current
    const v = pour.current
    v.x += (x - v.x) * 0.03
    v.y += (-y - v.y) * 0.03
    material.uniforms.slosh.value.addScaledVector(v, delta * 0.22)
    material.uniforms.stir.value = Math.min(v.length(), 1) * 0.9
    material.uniforms.time.value += delta
  })

  return (
    <mesh ref={meshRef} position={[0, 0, WALL_Z]} material={material}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  )
}

function Bouquet() {
  const [hand, bouquet] = useLoader(OBJLoader, [`${BASE}obj/hand.obj`, `${BASE}obj/bouquet.obj`])
  useMemo(() => {
    for (const obj of [hand, bouquet]) {
      obj.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          const mats = Array.isArray(child.material) ? child.material : [child.material]
          mats.forEach((m) => applyLegacyLighting(m))
        }
      })
    }
  }, [hand, bouquet])
  const group = useRef<THREE.Group>(null)
  const tilt = useTilt()
  useFrame(({ camera, size }) => {
    const g = group.current
    if (!g) return
    // How far the hand can slide and stay on screen: about a third of the
    // visible width/height at its depth (narrow on a phone held upright).
    const cam = camera as THREE.PerspectiveCamera
    const halfH = cam.position.z * Math.tan((cam.fov * Math.PI) / 360)
    const halfW = halfH * (size.width / size.height)
    const reachX = Math.min(60, halfW * 0.32)
    const reachY = Math.min(38, halfH * 0.25)
    // Ease toward the phone's tilt, so the hand sways rather than jumps.
    const { x, y } = tilt.current
    const ease = 0.06
    g.rotation.z += (-x * 0.75 - g.rotation.z) * ease
    g.rotation.y += (x * 0.45 - g.rotation.y) * ease
    g.rotation.x += (y * 0.35 - g.rotation.x) * ease
    g.position.x += (8 + x * reachX - g.position.x) * ease
    g.position.y += (-3 - y * reachY - g.position.y) * ease
  })
  return (
    <group ref={group} position={[8, -3, 0]}>
      <primitive object={hand} scale={60} />
      <primitive object={bouquet} scale={60} />
    </group>
  )
}

/** The phone's tilt from its motion sensors, each axis from -1 to 1: x is
 *  tilting left/right, y is tilting toward/away from you, relative to how
 *  it was held when the page opened. Stays 0 on computers. iPhones only
 *  share motion after a tap, so the first tap asks for permission. */
function useTilt() {
  const tilt = useRef({ x: 0, y: 0 })
  useEffect(() => {
    if (!IS_MOBILE) return
    let rest: number | null = null
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return
      // Map the sensor axes onto the screen as it's currently rotated.
      const angle = screen.orientation?.angle ?? 0
      let side = e.gamma
      let forward = e.beta
      if (angle === 90) [side, forward] = [e.beta, -e.gamma]
      else if (angle === 270 || angle === -90) [side, forward] = [-e.beta, e.gamma]
      rest ??= forward
      const clamp = (v: number) => THREE.MathUtils.clamp(v / 40, -1, 1)
      // Smooth out the sensor's jitter.
      const t = tilt.current
      t.x += (clamp(side) - t.x) * 0.1
      t.y += (clamp(forward - rest) - t.y) * 0.1
    }
    // Listen straight away: Android sends motion without asking, and on
    // iPhone it starts once allowed (the intro asks on every Next tap; a
    // tap on this page asks too, in case it's the first page).
    window.addEventListener('deviceorientation', onOrientation)
    const ask = () => requestMotionPermission()
    window.addEventListener('pointerdown', ask, { once: true })
    return () => {
      window.removeEventListener('pointerdown', ask)
      window.removeEventListener('deviceorientation', onOrientation)
    }
  }, [])
  return tilt
}

const LIGHTS = [0x6824b5, 0x00b5a8, 0x80ff80, 0xffaa00] // purple, cyan, green, yellow

function OrbitingLights() {
  const refs = useRef<(THREE.PointLight | null)[]>([])
  useFrame(() => {
    const t = Date.now()
    const [l1, l2, l3, l4] = refs.current
    if (l1) l1.position.set(Math.sin(t * 0.0005 * 0.7) * 20, 75, Math.cos(t * 0.0005 * 0.3) * 30)
    if (l2) l2.position.set(Math.cos(t * 0.005 * 0.3) * 30, Math.sin(t * 0.0005 * 0.5) * 40, Math.sin(t * 0.0005 * 0.7) * 30)
    if (l3) l3.position.set(Math.sin(t * 0.0005 * 0.7) * 30, Math.cos(t * 0.0005 * 0.3), Math.sin(t * 0.0005 * 0.5) * 30)
    if (l4) l4.position.set(Math.sin(t * 0.0005 * 0.3) * 30, Math.cos(t * 0.0005 * 0.7) * 30, Math.sin(t * 0.0005 * 0.5) * 30)
  })
  return (
    <>
      {LIGHTS.map((hex, i) => (
        <pointLight
          key={hex}
          ref={(l) => { refs.current[i] = l }}
          color={rawColor(hex)}
          intensity={legacyIntensity(2)}
          distance={75}
          decay={LEGACY_DECAY}
        >
          <mesh>
            <sphereGeometry args={[0.5, 16, 8]} />
            <meshBasicMaterial color={rawColor(hex)} />
          </mesh>
        </pointLight>
      ))}
    </>
  )
}

function PointerCamera() {
  const { camera, scene } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current = {
        x: (e.clientX - window.innerWidth / 2) / 2,
        y: (e.clientY - window.innerHeight / 2) / 2,
      }
    }
    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [])
  useFrame(() => {
    const { x, y } = pointer.current
    camera.position.x += (-x - camera.position.x) * 0.001
    camera.position.y += (y - camera.position.y) * 0.001
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -120, 120)
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, -20, 30)
    camera.lookAt(scene.position)
  })
  return null
}

export function SludgeFlowerSketch() {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
      <Canvas
        legacy
        linear
        flat
        camera={{ fov: 45, near: 1, far: 2000, position: [0, 0, 275] }}
        gl={{ antialias: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* Everything appears together once all of it has loaded. */}
        <Suspense fallback={null}>
          <ShaderWall />
          <OrbitingLights />
          <Bouquet />
          <SceneReady />
        </Suspense>
        <PointerCamera />
      </Canvas>
    </div>
  )
}
