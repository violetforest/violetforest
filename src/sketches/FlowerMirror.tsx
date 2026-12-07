import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { SceneReady } from './ready'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { rawColor } from './legacyLights'
import { IS_MOBILE } from './mobile'

// React port of fL♡ա㉹r ɱĨᖆᖆōᖆ (flower mirror, 2017), from the original
// three.js r87 page (violetforest.github.io @ 13abd63). A bouquet and the
// walls of the room around it are drawn with an iridescent fresnel shader;
// the bouquet stares at itself in a mirror. Move the mouse to turn the
// bouquet, drag to orbit, and on phones tilt the device to move the mirror.

const BASE = `${import.meta.env.BASE_URL}flower-mirror/`

// The environment image the fresnel shader reflects and refracts: the
// holographic foil from the Teia mint of this piece (objkt 59385). If it
// can't load, a generated pastel holographic texture stands in.
const ENV_TEXTURE = `${BASE}textures/10243-1.jpg`

/** Files to fetch ahead of time when this page is up next. */
export const PRELOAD = [ENV_TEXTURE, `${BASE}obj/bouquet.obj`]

const fresnelVertexShader = `
uniform float mRefractionRatio;
uniform float mFresnelBias;
uniform float mFresnelScale;
uniform float mFresnelPower;
varying vec3 vReflect;
varying vec3 vRefract[3];
varying float vReflectionFactor;
void main() {
  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
  vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
  vec3 worldNormal = normalize( mat3( modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz ) * normal );
  vec3 I = worldPosition.xyz - cameraPosition;
  vReflect = reflect( I, worldNormal );
  vRefract[0] = refract( normalize( I ), worldNormal, mRefractionRatio );
  vRefract[1] = refract( normalize( I ), worldNormal, mRefractionRatio * 0.99 );
  vRefract[2] = refract( normalize( I ), worldNormal, mRefractionRatio * 0.98 );
  vReflectionFactor = mFresnelBias + mFresnelScale * pow( 1.0 + dot( normalize( I ), worldNormal ), mFresnelPower );
  gl_Position = projectionMatrix * mvPosition;
}
`

const fresnelFragmentShader = `
uniform samplerCube tCube;
varying vec3 vReflect;
varying vec3 vRefract[3];
varying float vReflectionFactor;
void main() {
  vec4 reflectedColor = textureCube( tCube, vec3( -vReflect.x, vReflect.yz ) );
  vec4 refractedColor = vec4( 1.0 );
  refractedColor.r = textureCube( tCube, vec3( -vRefract[0].x, vRefract[0].yz ) ).r;
  refractedColor.g = textureCube( tCube, vec3( -vRefract[1].x, vRefract[1].yz ) ).g;
  refractedColor.b = textureCube( tCube, vec3( -vRefract[2].x, vRefract[2].yz ) ).b;
  gl_FragColor = mix( refractedColor, reflectedColor, clamp( vReflectionFactor, 0.0, 1.0 ) );
}
`

/** Stand-in for the lost 1024.jpg: soft pastel holographic swirls. */
function makeHolographicCanvas(size = 512) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size
      const v = y / size
      const t = Math.sin(u * 7.0 + Math.sin(v * 5.0) * 1.5) + Math.cos(v * 6.0 + Math.sin(u * 4.0) * 1.8)
      const r = 0.78 + 0.22 * Math.sin(t * 2.0)
      const g = 0.78 + 0.22 * Math.sin(t * 2.0 + 2.1)
      const b = 0.80 + 0.20 * Math.sin(t * 2.0 + 4.2)
      const i = (y * size + x) * 4
      img.data[i] = r * 255
      img.data[i + 1] = g * 255
      img.data[i + 2] = b * 255
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas
}

/** Cube map with the same image on all six faces, like the original. */
function useEnvCube() {
  const [cube, setCube] = useState<THREE.CubeTexture | null>(null)
  useEffect(() => {
    let cancelled = false
    let made: THREE.CubeTexture | null = null
    const build = (image: HTMLImageElement | HTMLCanvasElement) => {
      if (cancelled) return
      made = new THREE.CubeTexture([image, image, image, image, image, image])
      made.needsUpdate = true
      setCube(made)
    }
    new THREE.ImageLoader().load(
      ENV_TEXTURE,
      (image) => build(image),
      undefined,
      () => build(makeHolographicCanvas())
    )
    return () => {
      cancelled = true
      made?.dispose()
    }
  }, [])
  return cube
}

function makeFresnelMaterial(cube: THREE.CubeTexture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      mRefractionRatio: { value: 1.02 },
      mFresnelBias: { value: 0.1 },
      mFresnelPower: { value: 2.0 },
      mFresnelScale: { value: 1.0 },
      tCube: { value: cube },
    },
    vertexShader: fresnelVertexShader,
    fragmentShader: fresnelFragmentShader,
    side: THREE.DoubleSide,
  })
}

function Room({ material }: { material: THREE.Material }) {
  // Six thin boxes around the scene, all iridescent.
  return (
    <>
      <mesh material={material} position={[0, 0, -600]}><boxGeometry args={[2000, 2000, 10]} /></mesh>
      <mesh material={material} position={[-600, 0, 0]}><boxGeometry args={[10, 2000, 2000]} /></mesh>
      <mesh material={material} position={[600, 0, 0]}><boxGeometry args={[10, 2000, 2000]} /></mesh>
      <mesh material={material} position={[0, 0, 600]}><boxGeometry args={[2000, 2000, 10]} /></mesh>
      <mesh material={material} position={[0, -600, 0]}><boxGeometry args={[2000, 10, 2000]} /></mesh>
      <mesh material={material} position={[0, 600, 0]}><boxGeometry args={[2000, 5, 2000]} /></mesh>
    </>
  )
}

function Bouquet({ material, pointer }: { material: THREE.Material; pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const source = useLoader(OBJLoader, `${BASE}obj/bouquet.obj`)
  const bouquet = useMemo(() => {
    const obj = source.clone(true)
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) child.material = material
    })
    obj.position.set(8, -30, 300)
    obj.scale.setScalar(150)
    return obj
  }, [source, material])

  useFrame(() => {
    const { x: mouseX, y: mouseY } = pointer.current
    // Same steering as the original: clamp the tilt, then nudge by the
    // pointer (offset by the bouquet's position, so it slowly turns).
    bouquet.rotation.x = THREE.MathUtils.clamp(bouquet.rotation.x, 5, 5.5)
    bouquet.rotation.x += (mouseY - bouquet.position.x) * 0.00005
    bouquet.rotation.y += (mouseX - bouquet.position.y) * 0.00005
  })

  return <primitive object={bouquet} />
}

// The original only used device orientation on touch devices that aren't
// Safari (iOS Safari needs a permission prompt it never asked for).
function wantsDeviceOrientation() {
  const touch = 'ontouchstart' in window
  const safari = /version\/[\d.]+.*Safari/.test(navigator.userAgent)
  return touch && !safari
}

function useDeviceOrientation(object: THREE.Object3D) {
  useEffect(() => {
    if (!wantsDeviceOrientation()) return
    let device: DeviceOrientationEvent | null = null
    let screen = 0
    const onDevice = (e: DeviceOrientationEvent) => { device = e }
    const onScreen = () => { screen = (window.screen.orientation?.angle ?? 0) }
    onScreen()
    window.addEventListener('deviceorientation', onDevice)
    window.addEventListener('orientationchange', onScreen)
    object.rotation.reorder('YXZ')

    const zee = new THREE.Vector3(0, 0, 1)
    const euler = new THREE.Euler()
    const q0 = new THREE.Quaternion()
    const q1 = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)) // -PI/2 around x
    let frame = 0
    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (!device) return
      const d = THREE.MathUtils.degToRad
      const alpha = device.alpha ? d(device.alpha) : 0
      const beta = device.beta ? d(device.beta) : 0
      const gamma = device.gamma ? d(device.gamma) : 0
      const orient = screen ? d(screen) : 0
      euler.set(beta, alpha, -gamma, 'YXZ')
      object.quaternion.setFromEuler(euler)
      object.quaternion.multiply(q1)
      object.quaternion.multiply(q0.setFromAxisAngle(zee, -orient))
    }
    tick()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('deviceorientation', onDevice)
      window.removeEventListener('orientationchange', onScreen)
    }
  }, [object])
}

function Mirror() {
  const mirror = useMemo(() => {
    const dpr = window.devicePixelRatio
    const m = new Reflector(new THREE.PlaneGeometry(300, 300), {
      clipBias: 0.001,
      textureWidth: window.innerWidth * dpr,
      textureHeight: window.innerHeight * dpr,
      color: rawColor(0x889999),
    })
    m.position.set(0, 0, -200)
    return m
  }, [])
  useEffect(() => () => mirror.dispose(), [mirror])
  useDeviceOrientation(mirror)
  return <primitive object={mirror} />
}

function LookAtCentre() {
  const { camera, scene } = useThree()
  useFrame(() => camera.lookAt(scene.position))
  return null
}

function Scene({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const cube = useEnvCube()
  const material = useMemo(() => (cube ? makeFresnelMaterial(cube) : null), [cube])
  useEffect(() => () => material?.dispose(), [material])
  if (!material) return null
  return (
    // Everything appears together once all of it has loaded.
    <Suspense fallback={null}>
      <Room material={material} />
      <Bouquet material={material} pointer={pointer} />
      <Mirror />
      <LookAtCentre />
      <SceneReady />
    </Suspense>
  )
}

const INFO_ICON =
  'M50,0C22.386,0,0,22.386,0,50s22.386,50,50,50s50-22.386,50-50S77.614,0,50,0z M47.557,89.203  c-1.431,0.826-2.766,1.24-4.006,1.24c-1.016,0-1.89-0.451-2.622-1.354c-0.733-0.902-1.1-2.199-1.1-3.891  c0-2.443,0.995-7.367,2.988-14.773c3.931-14.51,5.897-23.25,5.897-26.221c0-1.428-0.545-2.143-1.635-2.143  c-1.204,0-4.192,1.635-8.966,4.905l-1.128-2.255c9.288-6.954,15.394-10.432,18.316-10.432c0.898,0,1.59,0.253,2.078,0.761  c0.486,0.507,0.73,1.25,0.73,2.227c0,2.368-0.865,6.805-2.594,13.309c-4.404,16.578-6.605,26.633-6.605,30.166  c0,1.279,0.583,1.918,1.749,1.918c1.354,0,4.38-1.691,9.081-5.076l1.127,2.199C55.492,84.109,51.054,87.248,47.557,89.203z   M61.127,22.37c-1.26,1.429-2.697,2.143-4.312,2.143c-1.316,0-2.406-0.441-3.271-1.325c-0.865-0.883-1.297-2.095-1.297-3.637  c0-1.917,0.678-3.609,2.029-5.075c1.354-1.466,2.857-2.199,4.512-2.199c1.316,0,2.35,0.414,3.102,1.241  c0.752,0.827,1.127,2.011,1.127,3.552C63.016,19.175,62.387,20.942,61.127,22.37z'

const STYLES = `
  @keyframes flower-mirror-gradient {
    0% { background-position: 0% 36%; }
    50% { background-position: 100% 65%; }
    100% { background-position: 0% 36%; }
  }
  .flower-mirror-info { font-size: 1.7em; }
  @media (max-width: 1200px) { .flower-mirror-info { font-size: 1.2em; } }
  @media (max-width: 640px) { .flower-mirror-info { font-size: 1em; } }
`

export function FlowerMirrorSketch() {
  const pointer = useRef({ x: 0, y: 0 })
  const [showInfo, setShowInfo] = useState(false)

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

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        cursor: 'move',
        fontFamily: "'VT323', monospace",
        fontSize: 20,
        backgroundColor: '#ffcfee',
        background:
          'linear-gradient(243deg, #ffd1ee, #fef6a9, #e0ffc6, #b2f3fc, #d5c2ff, #d5c2ff, #e8c2ff, #ffc2f0, #ffd7c2, #fffa8a, #e2fcdf, #dff1fc, #e8dffc)',
        backgroundSize: '300% 300%',
        animation: 'flower-mirror-gradient 59s ease infinite',
      }}
    >
      <style>{STYLES}</style>
      <Canvas
        legacy
        linear
        flat
        // The original starts at (267, 0, 500); its orbit controls clamp the
        // distance to 500 on the first update.
        // On phones, fov 72 rather than the original 40: twice the view, so
        // everything shows at half size while the camera stays in the room.
        camera={{ fov: IS_MOBILE ? 72 : 40, near: 5, far: 2000, position: [236, 0, 441] }}
        gl={{ alpha: true }}
        style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
      >
        <Scene pointer={pointer} />
        <OrbitControls maxDistance={500} minDistance={0} enableDamping={false} />
      </Canvas>

      <button
        onClick={() => setShowInfo((s) => !s)}
        aria-label={showInfo ? 'Hide info' : 'About this piece'}
        style={{
          position: 'absolute', bottom: 0, right: 0, margin: '2em', zIndex: 30,
          padding: 0, background: 'none', border: 'none', cursor: 'pointer',
        }}
      >
        <svg viewBox="0 0 100 100" style={{ width: 50, height: 50, fill: showInfo ? '#000' : '#fff', transition: 'fill 1s' }}>
          <path d={INFO_ICON} />
        </svg>
      </button>

      <div
        style={{
          position: 'absolute', inset: 0, margin: '1em', overflowY: 'auto',
          zIndex: showInfo ? 5 : -1, pointerEvents: showInfo ? 'auto' : 'none',
        }}
      >
        <div
          className="flower-mirror-info"
          style={{
            padding: '2em 3em',
            background: 'rgba(255, 255, 255, 0.8)',
            opacity: showInfo ? 1 : 0,
            visibility: showInfo ? 'visible' : 'hidden',
            transition: 'all 1s',
          }}
        >
          <h1 style={{ fontSize: '1.3em', margin: 0 }}>fL♡ա㉹r ɱĨᖆᖆōᖆ</h1>
          <h1 style={{ fontSize: '1.3em', margin: 0 }}>Violet Forest</h1>
          <h1 style={{ fontSize: '1.3em', margin: 0 }}>2017</h1>
          <h1 style={{ fontSize: '1.3em', margin: 0 }}>WebGL</h1>
          <p>
            fL♡ա㉹r ɱĨᖆᖆōᖆ attempts to recreate with the graphics card the pastel iridescent effect that
            is currently trendy in textiles, printing, and femme consumerism. The flower staring at itself
            in the mirror is a metaphor for selfie culture. The obsession of staring at oneself's beauty in
            the mirror parallels the obsession of staring at iridescent objects.
          </p>
          <p>
            You can zoom in, zoom out, and move the flower to get lost in the light hitting the fresnel
            shader at different angles, similar to the way one gets lost staring at the image of oneself in
            a phone's front-facing camera. The mobile version of the website allows you to use your
            device's orientation to move the mirror around like a pocket mirror.
          </p>
        </div>
      </div>
    </div>
  )
}
