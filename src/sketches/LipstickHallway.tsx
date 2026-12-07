import { Suspense, useEffect, useMemo } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { SceneReady } from './ready'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { applyLegacyLighting, legacyIntensity, LEGACY_DECAY, rawColor } from './legacyLights'

// React port of public/lipstick-hallway (2017): a mirrored room with a grid
// skybox, two plants, and a lipstick, clutch, rose, hearts, lighter and
// flip phone floating and tumbling. Drag to orbit.

const BASE = `${import.meta.env.BASE_URL}lipstick-hallway/`

// Point lights didn't work on some Android phones, so the original fell
// back to flat-coloured walls there.
const USE_POINT_LIGHTS = typeof navigator === 'undefined' || !/Android/i.test(navigator.userAgent)

const glowVertexShader = `
uniform vec3 viewVector;
uniform float c;
uniform float p;
varying float intensity;
void main() {
  vec3 vNormal = normalize( normalMatrix * normal );
  vec3 vNormel = normalize( normalMatrix * viewVector );
  intensity = pow( c - dot(vNormal, vNormel), p );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`

const glowFragmentShader = `
uniform vec3 glowColor;
varying float intensity;
void main() {
  vec3 glow = glowColor * intensity;
  gl_FragColor = vec4( glow, 0.5 );
}
`

type Floater = {
  file: string
  material: 'normal' | 'glow'
  scale: number
  // Initial rotation ranges, as in the original.
  rot: [number, number, number]
}

// Floating, tumbling models, in the original's order. Their x position is
// animated; y and z are random within the room.
const FLOATERS: Floater[] = [
  { file: 'lipstick.obj', material: 'normal', scale: 11, rot: [40, 0, 40] },
  { file: 'clutch.obj', material: 'normal', scale: 40, rot: [90, 0, 90] },
  { file: 'rose.obj', material: 'normal', scale: 20, rot: [90, 0, 100] },
  { file: 'heart.obj', material: 'glow', scale: 15, rot: [90, 0, 90] },
  { file: 'heart.obj', material: 'glow', scale: 15, rot: [90, 0, 90] },
  { file: 'heart.obj', material: 'glow', scale: 15, rot: [90, 0, 90] },
  { file: 'lighter.obj', material: 'glow', scale: 12, rot: [90, 0, 90] },
  { file: 'cellphone.obj', material: 'normal', scale: 0.05, rot: [40, 40, 40] },
]

const FILES = Array.from(new Set([...FLOATERS.map((f) => f.file), 'plant.obj']))

/** Files to fetch ahead of time when this page is up next. */
export const PRELOAD = [...FILES.map((f) => BASE + 'obj/' + f), BASE + 'cubeTexture/grid.jpeg']

function Props() {
  const { camera } = useThree()
  const loaded = useLoader(OBJLoader, FILES.map((f) => BASE + 'obj/' + f))
  const byFile = useMemo(() => Object.fromEntries(FILES.map((f, i) => [f, loaded[i]])), [loaded])

  const materials = useMemo(() => {
    const normal = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide })
    const glow = new THREE.ShaderMaterial({
      uniforms: {
        c: { value: 1.0 },
        p: { value: 1.4 },
        glowColor: { value: rawColor(0xff1493) },
        // Live reference to the camera position, like the original.
        viewVector: { value: camera.position },
      },
      vertexShader: glowVertexShader,
      fragmentShader: glowFragmentShader,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
    })
    return { normal, glow }
  }, [camera])

  useEffect(() => () => { materials.normal.dispose(); materials.glow.dispose() }, [materials])

  const withMaterial = (source: THREE.Group, material: THREE.Material) => {
    const obj = source.clone(true)
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) child.material = material
    })
    return obj
  }

  const floaters = useMemo(
    () =>
      FLOATERS.map((f) => {
        const obj = withMaterial(byFile[f.file], materials[f.material])
        obj.position.set(0, Math.random() * 150 + 20, Math.random() * 60 - 60)
        obj.rotation.set(Math.random() * f.rot[0], Math.random() * f.rot[1], f.file === 'rose.obj' ? Math.random() * 100 - 50 : Math.random() * f.rot[2])
        obj.scale.setScalar(f.scale)
        return obj
      }),
    [byFile, materials]
  )

  const plants = useMemo(
    () =>
      [-150, 150].map((x) => {
        const obj = withMaterial(byFile['plant.obj'], materials.normal)
        obj.scale.setScalar(40)
        obj.position.set(x, 25, -300)
        return obj
      }),
    [byFile, materials]
  )

  useFrame((_, delta) => {
    const timer = 0.0001 * Date.now()
    floaters.forEach((obj, i) => {
      if (USE_POINT_LIGHTS) obj.rotation.x += delta * 0.3 * (i % 2 ? 1 : -1)
      obj.position.x = 50 * Math.sin(timer + i)
    })
  })

  return (
    <>
      {floaters.map((obj, i) => <primitive key={'f' + i} object={obj} />)}
      {plants.map((obj, i) => <primitive key={'p' + i} object={obj} />)}
    </>
  )
}

function GridRoom() {
  const grid = useLoader(THREE.TextureLoader, BASE + 'cubeTexture/grid.jpeg')
  const geometry = useMemo(() => {
    const g = new THREE.BoxGeometry(1000, 1000, 1000)
    g.scale(-1, 1, 1) // faces point inward
    return g
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial map={grid} />
    </mesh>
  )
}

function Mirrors() {
  // Sized from the window at load, like the original.
  const mirrors = useMemo(() => {
    const W = window.innerWidth
    const H = window.innerHeight
    const dpr = window.devicePixelRatio
    const opts = { clipBias: 0.003, textureWidth: W * dpr, textureHeight: H * dpr, color: rawColor(0x777777) }
    const ground = new Reflector(new THREE.PlaneGeometry(W, H / 2), opts)
    ground.rotateX(-Math.PI / 2)
    const vertical = new Reflector(new THREE.PlaneGeometry(120, 120), opts)
    vertical.position.set(0, 95, -85)
    return [ground, vertical]
  }, [])
  useEffect(() => () => mirrors.forEach((m) => m.dispose()), [mirrors])
  return <>{mirrors.map((m, i) => <primitive key={i} object={m} />)}</>
}

function Walls() {
  const { geometry, wall, top } = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(window.innerWidth / 1.5, window.innerHeight / 2)
    const wall = USE_POINT_LIGHTS
      ? applyLegacyLighting(new THREE.MeshPhongMaterial({ color: rawColor(0xffffff), shininess: 100 }))
      : new THREE.MeshBasicMaterial({ color: rawColor(0x5b23aa) })
    const top = USE_POINT_LIGHTS
      ? applyLegacyLighting(new THREE.MeshPhongMaterial({ color: rawColor(0xffffff), shininess: 100 }))
      : new THREE.MeshBasicMaterial({ color: rawColor(0x3e0c71) })
    return { geometry, wall, top }
  }, [])
  useEffect(() => () => { geometry.dispose(); wall.dispose(); top.dispose() }, [geometry, wall, top])
  return (
    <>
      <mesh geometry={geometry} material={top} position={[0, 200, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={geometry} material={wall} position={[0, 100, -100]} />
      <mesh geometry={geometry} material={wall} position={[0, 100, 100]} rotation={[0, Math.PI, 0]} />
    </>
  )
}

function Lights() {
  const light = (hex: number, intensity: number, distance: number, position: [number, number, number]) => (
    <pointLight
      color={rawColor(hex)}
      intensity={legacyIntensity(intensity)}
      distance={distance}
      decay={LEGACY_DECAY}
      position={position}
    />
  )
  return (
    <>
      {light(0x7f00ff, 1.5, 200, [0, 120, 0])}
      {light(0xff1493, 0.5, 50, [550, 100, 0])}
      {light(0xff1493, 0.5, 500, [-550, 100, 0])}
      {light(0xff1493, 0.5, 1000, [0, 100, 550])}
    </>
  )
}

export function LipstickHallwaySketch() {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000', cursor: 'move' }}>
      <Canvas
        legacy
        linear
        flat
        // The original starts at z=600 but its orbit controls clamp the
        // distance to 250 on the first update.
        camera={{ fov: 35, near: 1, far: 10000, position: [0, 100, 250] }}
        style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
      >
        {/* Everything appears together once all of it has loaded. */}
        <Suspense fallback={null}>
          <GridRoom />
          <Mirrors />
          <Walls />
          <Lights />
          <Props />
          <SceneReady />
        </Suspense>
        <OrbitControls target={[0, 100, 0]} maxDistance={250} minDistance={10} enableDamping={false} />
      </Canvas>
    </div>
  )
}
