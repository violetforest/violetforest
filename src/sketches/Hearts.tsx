import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { makeFxrand, randomFxhash } from './fxhash'
import { SceneReady } from './ready'
import { IS_MOBILE } from './mobile'
import { useTilt } from './tilt'

// React port of ｡ₓˑ༺ʚ♡ɞ༻ˑₓ｡ by Violet Forest (fxhash). A plasma shader
// whose palette and motion come from fxhash's seeded random generator,
// behind spinning chrome hearts that mirror an environment cube. A fresh
// random hash is made on every load, so every visit is a new plasma; the
// hearts' placement was always random per load in the original. Models and
// cube map are the piece's own, from its objkt mint (443750).
// Drag sideways to spin the tribal heart.

const BASE = `${import.meta.env.BASE_URL}hearts/`
const HEART_OBJ = `${BASE}models/heart.obj`
const TRIBAL_HEART_OBJ = `${BASE}models/tribalheart.obj`
const CUBE_FACES = ['px', 'nx', 'py', 'ny', 'pz', 'nz'].map((f) => `${BASE}textures/cube/${f}.png`)

// Vertex shader as in the piece (its glow uniforms are unused by the plasma).
const vertexShader = /* glsl */ `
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

// Fragment shader from the piece: 'Plasma' by Viktor Korsun (2011), with
// the hsv palette (shadertoy 4s3Xz8) bent by the fx uniforms. One addition:
// `flow` shifts the plasma as a phone is tilted (always 0 on computers).
const fragmentShader = /* glsl */ `
  uniform vec2 iResolution;
  uniform float iGlobalTime;
  uniform float fx;
  uniform float fx2;
  uniform float fx3;
  uniform float fx4;
  uniform float fx5;
  uniform float fx6;
  uniform float fx7;
  uniform float fx8;
  uniform float fx9;
  uniform float fx10;
  uniform float fx11;
  uniform float fx12;
  uniform float fx13;
  uniform vec2 flow;

  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(fx2, fx3 / 2.640, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, fx5), c.y);
  }

  float range(float val, float mi, float ma) {
    return val * (ma - mi) + mi;
  }

  void main(void) {
    vec2 p = -1.0 + 2.0 * gl_FragCoord.xy / iResolution.xy - flow;
    float t = iGlobalTime / 5.;

    float x = p.x;
    float y = p.y;

    float mov0 = x+y+cos(sin(t)*2.0)*fx10+sin(x/100.)*1000.;
    float mov1 = y / 0.3 +  t;
    float mov2 = x / fx6;

    float c1 = abs(sin(mov1+t)/2.+mov2/2.-mov1-mov2+t);
    float c2 = abs(sin(c1+sin(mov0/fx11+t)+sin(y/40.+t)+sin((x+y)/fx9)*3.));
    float c3 = abs(sin(c2+cos(mov1+mov2+c2)+cos(mov2)+sin(x/fx13)));

    vec3 col = hsv2rgb(vec3(range(c2, fx4, 0.95), range(c3, 0.5, fx), range(c3, fx8, fx7)));

    gl_FragColor = vec4(col, 1.);
  }
`

const randomBetween = (min: number, max: number) => Math.random() * (max - min) + min

/** The plasma uniforms, drawn from the fxhash like on a mint. */
function plasmaUniforms(fxhash: string) {
  const fxrand = makeFxrand(fxhash)
  const between = (min: number, max: number) => min + (max - min) * fxrand()
  return {
    iGlobalTime: { value: 5.0 },
    iResolution: { value: new THREE.Vector2() },
    fx: { value: between(-0.5, 1.1) },
    fx2: { value: between(0.6, 1.3) },
    fx3: { value: between(1.8, 2.3) },
    fx4: { value: between(0.15, 1.5) },
    fx5: { value: between(0.5, 3.5) },
    fx6: { value: between(-0.2, -0.25) },
    fx7: { value: between(-0.9, 3.2) },
    fx8: { value: between(0.5, 1) },
    fx9: { value: between(0, 50) },
    fx10: { value: between(0, 50) },
    fx11: { value: between(0, 50) },
    fx12: { value: between(0, 50) },
    fx13: { value: between(0, 50) },
    flow: { value: new THREE.Vector2() },
  }
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Could not load ${url}`))
    img.src = url
  })
}

/** Neutral stand-in for the piece's cube map, if it can't load. */
function fallbackFace() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#ffffff')
  g.addColorStop(0.5, '#9a9aa6')
  g.addColorStop(1, '#2a2a30')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return canvas
}

/** The environment cube, as in the piece: refraction mapping, used for the
 *  background and for the hearts' reflections. */
async function loadEnvCube() {
  const faces = await Promise.all(CUBE_FACES.map(loadImage)).catch(() => CUBE_FACES.map(fallbackFace))
  const texture = new THREE.CubeTexture(faces as HTMLImageElement[])
  texture.mapping = THREE.CubeRefractionMapping
  texture.needsUpdate = true
  return texture
}

function Plasma({ fxhash }: { fxhash: string }) {
  const { gl, size } = useThree()
  const uniforms = useMemo(() => plasmaUniforms(fxhash), [fxhash])
  const start = useMemo(() => Date.now(), [])
  // Full-window box 100 units in front of the camera, as in the piece.
  const [box] = useState(() => [window.innerWidth, window.innerHeight] as const)

  useEffect(() => {
    gl.getDrawingBufferSize(uniforms.iResolution.value)
  }, [gl, size, uniforms])

  // On phones, tilting makes the plasma flow toward the low side, easing
  // in like the sludge in sludge flower.
  const tilt = useTilt()
  const pour = useRef(new THREE.Vector2())
  useFrame((_, delta) => {
    uniforms.iGlobalTime.value = (Date.now() - start) * 0.001
    const { x, y } = tilt.current
    const v = pour.current
    v.x += (x - v.x) * 0.03
    v.y += (-y - v.y) * 0.03
    uniforms.flow.value.addScaledVector(v, delta * 0.3)
  })

  return (
    <mesh position={[0, 0, -100]}>
      <boxGeometry args={[box[0], box[1], 1]} />
      <shaderMaterial uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  )
}

type Placement = { position: [number, number, number]; rotationZ: number; scale: number }

/** Where the piece scatters its eight hearts (fresh every load). */
function heartPlacements(): Placement[] {
  const out: Placement[] = []
  for (let i = 0; i < 3; i++)
    out.push({ position: [randomBetween(30, 75), randomBetween(-30, 30), -35], rotationZ: Math.random() * 20 - 50, scale: randomBetween(2, 5) })
  for (let i = 0; i < 3; i++)
    out.push({ position: [randomBetween(-75, -30), randomBetween(-30, 30), -40], rotationZ: Math.random() * 20 - 10, scale: randomBetween(2, 5) })
  out.push({ position: [randomBetween(-20, 20), randomBetween(20, 30), -40], rotationZ: Math.random() * 20 - 10, scale: randomBetween(3, 6) })
  out.push({ position: [randomBetween(-20, 20), randomBetween(-30, -40), -40], rotationZ: Math.random() * 50 - 10, scale: randomBetween(3, 6) })
  return out
}

function withMaterial(object: THREE.Object3D, material: THREE.Material) {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) child.material = material
  })
  return object
}

type Loaded = { envMap: THREE.CubeTexture; models: THREE.Object3D[]; tribal: THREE.Object3D | null; dispose: () => void }

/** Loads the cube map and both models at the same time, then builds the
 *  scene's hearts, so everything can appear at once. */
async function loadScene(): Promise<Loaded> {
  const loader = new OBJLoader()
  const [envMap, heart, tribal] = await Promise.all([
    loadEnvCube(),
    loader.loadAsync(HEART_OBJ),
    // Without the tribal heart the piece still works.
    loader.loadAsync(TRIBAL_HEART_OBJ).catch(() => null),
  ])
  const wire = new THREE.MeshStandardMaterial({
    envMap, color: 0xffffff, roughness: 0.2, metalness: 1, side: THREE.DoubleSide, wireframe: true,
  })
  const solid = new THREE.MeshStandardMaterial({
    envMap, color: 0xffffff, roughness: 0.1, metalness: 1, side: THREE.DoubleSide,
  })
  const models = heartPlacements().map(({ position, rotationZ, scale }) => {
    const obj = withMaterial(heart.clone(), wire)
    obj.position.set(...position)
    obj.rotation.z = rotationZ
    obj.scale.setScalar(scale)
    return obj
  })
  if (tribal) {
    withMaterial(tribal, solid)
    tribal.position.set(0, -42, -50)
    tribal.rotation.y = 10
    tribal.scale.setScalar(120)
    models.push(tribal)
  }
  return {
    envMap,
    models,
    tribal,
    dispose: () => {
      envMap.dispose()
      wire.dispose()
      solid.dispose()
    },
  }
}

const SPIN = 0.03 // the piece's own spin per frame (at 60 fps)
const DRAG_SPEED = 0.01 // radians per pixel dragged
const MAX_FLICK = 0.6 // fastest a flick can spin it, per frame
const FRICTION = 0.985 // a flicked spin slows by this much each frame
const IDLE_MS = 5000 // untouched this long, it goes back to spinning itself

/** The tribal heart spins by itself only while nobody is touching it. Drag
 *  (or swipe) sideways to turn it; let go and it carries on at the speed of
 *  the flick, slowing to a stop. Left alone for a few seconds, its own slow
 *  spin eases back in. */
function useSpinnable(target: THREE.Object3D | null) {
  const gl = useThree((s) => s.gl)
  const spin = useRef({
    dragging: false,
    lastX: 0,
    velocity: SPIN,
    lastTouch: -Infinity,
    // Recent pointer positions, to measure how fast it was flicked.
    samples: [] as { t: number; x: number }[],
  })

  useEffect(() => {
    if (!target) return
    const el = gl.domElement
    const s = spin.current
    el.style.cursor = 'grab'
    const down = (e: PointerEvent) => {
      s.dragging = true
      s.lastX = e.clientX
      s.velocity = 0
      s.samples = [{ t: performance.now(), x: e.clientX }]
      s.lastTouch = performance.now()
      el.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
    }
    const move = (e: PointerEvent) => {
      if (!s.dragging) return
      target.rotation.y += (e.clientX - s.lastX) * DRAG_SPEED
      s.lastX = e.clientX
      const now = performance.now()
      s.lastTouch = now
      s.samples.push({ t: now, x: e.clientX })
      while (s.samples.length > 2 && now - s.samples[0].t > 100) s.samples.shift()
    }
    const up = () => {
      if (!s.dragging) return
      s.dragging = false
      el.style.cursor = 'grab'
      const now = performance.now()
      s.lastTouch = now
      // Speed of the last ~100 ms of the drag, as radians per frame; a
      // drag that stopped before letting go doesn't flick at all.
      const first = s.samples[0]
      const ms = now - first.t
      const perFrame = ms > 0 ? ((s.lastX - first.x) * DRAG_SPEED * 16.7) / ms : 0
      s.velocity = THREE.MathUtils.clamp(perFrame, -MAX_FLICK, MAX_FLICK)
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.style.cursor = ''
    }
  }, [gl, target])

  return spin
}

function Hearts({ models, tribal }: { models: THREE.Object3D[]; tribal: THREE.Object3D | null }) {
  const spin = useSpinnable(tribal)
  useFrame(() => {
    const s = spin.current
    for (const m of models) {
      if (m !== tribal) m.rotation.y += SPIN
      else if (!s.dragging) {
        if (performance.now() - s.lastTouch > IDLE_MS) s.velocity += (SPIN - s.velocity) * 0.02
        else s.velocity *= FRICTION
        m.rotation.y += s.velocity
      }
    }
  })

  return (
    <>
      {models.map((m) => (
        <primitive key={m.uuid} object={m} />
      ))}
    </>
  )
}

function Scene({ fxhash }: { fxhash: string }) {
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const scene = useThree((s) => s.scene)

  useEffect(() => {
    let cancelled = false
    let result: Loaded | null = null
    loadScene()
      .then((r) => {
        result = r
        if (cancelled) r.dispose()
        else setLoaded(r)
      })
      .catch((err) => console.error('Hearts failed to load', err))
    return () => {
      cancelled = true
      result?.dispose()
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    scene.background = loaded.envMap
    return () => { scene.background = null }
  }, [scene, loaded])

  // Plasma and hearts appear together once everything has loaded.
  if (!loaded) return null
  return (
    <>
      <Plasma fxhash={fxhash} />
      <Hearts models={loaded.models} tribal={loaded.tribal} />
      <SceneReady />
    </>
  )
}

/** Files to fetch ahead of time when this page is up next. */
export const PRELOAD = [HEART_OBJ, TRIBAL_HEART_OBJ, ...CUBE_FACES]

/** `fxhash` pins a specific plasma (e.g. a minted one); omit for a random
 *  one. The preview page also takes ?fxhash=... */
export function HeartsSketch({ fxhash }: { fxhash?: string } = {}) {
  const [hash] = useState(
    () => fxhash ?? new URLSearchParams(window.location.search).get('fxhash') ?? randomFxhash()
  )
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
      <Canvas
        legacy
        linear
        flat
        // On phones, 50 back from the original (z 0), so the tribal heart, 50
        // in front of it before, is twice as far and shows at half size.
        camera={{ fov: 90, near: 1, far: 300, position: [0, 0, IS_MOBILE ? 50 : 0] }}
        style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
      >
        <Scene fxhash={hash} />
      </Canvas>
    </div>
  )
}
