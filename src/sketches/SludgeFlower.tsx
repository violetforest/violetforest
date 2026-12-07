import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SceneReady } from './ready'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { applyLegacyLighting, legacyIntensity, LEGACY_DECAY, rawColor } from './legacyLights'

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

const fragmentShader = `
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
      },
      vertexShader,
      fragmentShader,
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

  useFrame((_, delta) => {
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
  return (
    <>
      <primitive object={hand} position={[8, -3, 0]} scale={60} />
      <primitive object={bouquet} position={[8, -3, 0]} scale={60} />
    </>
  )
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
