import { useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { TrackballControls } from '@react-three/drei'
import * as THREE from 'three'
// Shader Park runs sculpture code with eval() and finds its API (rotateX,
// shape, color, ...) by name, so it must not be bundled and minified: the
// build would rename those functions. Ship its prebuilt file untouched and
// load it at runtime, as the original piece did.
import shaderParkUrl from 'shader-park-core/dist/shader-park-core.umd.js?url'

// React port of Y2K ✾ Flower by Violet Forest (fxhash, 3 January 2023).
// A Shader Park sculpture whose shape, twist, colour, metal and shine are
// all drawn from fxhash's seeded random generator, so every new hash is a
// new flower. Here a fresh random hash is made on every load, as fxhash
// does for each mint. Drag to spin it.

// The sculpture code, verbatim from the piece's sp-code.js (minus a debug
// log). Kept as a string: Shader Park parses it and runs it with its own
// API in scope, and minifying it as a function would break that.
const SP_CODE = `
  //face toward camera + time
  rotateX(PI/getRandomArbitrary(1, 20) - time );
  rotateY(PI/getRandomArbitrary(1, 20) - time );

  let s = getSpace();
  let r = getRayDirection();
  let z = getRandomArbitrary(0.1,0.8);
  let y = getRandomArbitrary(0.1,0.8);

  setStepSize(0.2);

  rotateX(s.x*getRandomFloat(10)*r.x);
  rotateZ(s.y*getRandomFloat(10)*r.z);

  let prettySphere = shape(() => {
    let a = s.x * vec3((getRandomArbitrary(0.,3.0) + s.x)/1.5, getRandomFloat(1), (getRandomFloat(2) + s.z));
    let d = s.x * vec3((getRandomArbitrary(0.,3.0) + r.x)/getRandomArbitrary(1.,3.0), getRandomFloat(1), (getRandomFloat(2) + normal.z));
    let e = normal.x * vec3((getRandomArbitrary(0.,2.0) + s.z)/getRandomArbitrary(1.,3.0), getRandomFloat(1), (getRandomFloat(2) + normal.z));

    color(FXRandomOption([a/getRandomArbitrary(0.5, 2), d, e/getRandomArbitrary(0.5, 5)]));

    metal(getRandomArbitrary(3.0,5.0));
    shine(getRandomArbitrary(1.,4.0));
    mirrorN(getRandomArbitrary(1.,1.2), getRandomArbitrary(.13,0.16));
    torus(0.2, .05);
    torus(getRandomArbitrary(0.1*y,z*getRandomArbitrary(0.5, 1.1)), 0.1 * s.x);
  });

  prettySphere();

  function FXRandomOption(options) {
    return options[Math.floor(fxrand(options) * options.length)];
  }

  function getRandomFloat(max) {
    return fxrand() * max;
  }

  function getRandomArbitrary(min, max) {
    return fxrand() * (max - min) + min;
  }
`

const ALPHABET = '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ'

/** A random fxhash-style hash: "oo" + 49 base58 characters. */
function randomFxhash() {
  let hash = 'oo'
  for (let i = 0; i < 49; i++) hash += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  return hash
}

/** fxhash's seeded generator (sfc32), exactly as in its page snippet. */
function makeFxrand(fxhash: string) {
  const b58dec = (str: string) => [...str].reduce((p, c) => (p * ALPHABET.length + ALPHABET.indexOf(c)) | 0, 0)
  const trunc = fxhash.slice(2)
  const regex = new RegExp('.{' + ((trunc.length / 4) | 0) + '}', 'g')
  let [a, b, c, d] = trunc.match(regex)!.map((h) => b58dec(h))
  return () => {
    a |= 0; b |= 0; c |= 0; d |= 0
    const t = (((a + b) | 0) + d) | 0
    d = (d + 1) | 0
    a = b ^ (b >>> 9)
    b = (c + (c << 3)) | 0
    c = (c << 21) | (c >>> 11)
    c = (c + t) | 0
    return (t >>> 0) / 4294967296
  }
}

type ShaderParkSource = {
  uniforms: { name: string; type: string; value: number | { x: number; y: number; z?: number; w?: number } }[]
  frag: string
  vert: string
  error?: unknown
}
type ShaderPark = { sculptToThreeJSShaderSource: (source: string) => ShaderParkSource }
type FxWindow = Window & {
  fxrand?: () => number
  fxhash?: string
  'shader-park-core'?: ShaderPark
}

let shaderParkPromise: Promise<ShaderPark> | null = null
function loadShaderPark() {
  shaderParkPromise ??= new Promise<ShaderPark>((resolve, reject) => {
    const w = window as FxWindow
    if (w['shader-park-core']) return resolve(w['shader-park-core'])
    const script = document.createElement('script')
    script.src = shaderParkUrl
    script.async = true
    script.onload = () => (w['shader-park-core'] ? resolve(w['shader-park-core']) : reject(new Error('Shader Park did not load')))
    script.onerror = () => reject(new Error('Shader Park failed to load'))
    document.head.appendChild(script)
  }).catch((err) => {
    shaderParkPromise = null
    throw err
  })
  return shaderParkPromise
}

/** Turn the sculpture code into GLSL with a fresh random fxhash. */
function generateFlower(sp: ShaderPark, fxhash: string) {
  const w = window as FxWindow
  // The sculpture code calls the global fxrand(), like on fxhash.
  const prev = { fxrand: w.fxrand, fxhash: w.fxhash }
  w.fxhash = fxhash
  w.fxrand = makeFxrand(fxhash)
  try {
    const src = sp.sculptToThreeJSShaderSource(SP_CODE)
    if (src.error) throw src.error
    return src
  } finally {
    w.fxrand = prev.fxrand
    w.fxhash = prev.fxhash
  }
}

/** Same mesh as Shader Park's createSculpture(), built with the site's three.js. */
function buildMesh(src: ShaderParkSource) {
  const uniforms: Record<string, THREE.IUniform> = {}
  for (const u of src.uniforms) {
    const v = u.value
    if (u.type === 'float') uniforms[u.name] = { value: v }
    else if (typeof v === 'object' && u.type === 'vec2') uniforms[u.name] = { value: new THREE.Vector2(v.x, v.y) }
    else if (typeof v === 'object' && u.type === 'vec3') uniforms[u.name] = { value: new THREE.Vector3(v.x, v.y, v.z) }
    else if (typeof v === 'object' && u.type === 'vec4') uniforms[u.name] = { value: new THREE.Vector4(v.x, v.y, v.z, v.w) }
  }
  uniforms.opacity = { value: 1.0 }
  uniforms.mouse = { value: new THREE.Vector3() }
  const radius = 2
  uniforms._scale = { value: radius }
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: src.vert,
    fragmentShader: src.frag,
    transparent: true,
    side: THREE.BackSide,
  })
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 8, 8), material)
}

function Flower({ src }: { src: ShaderParkSource }) {
  const mesh = useMemo(() => buildMesh(src), [src])

  useEffect(
    () => () => {
      mesh.geometry.dispose()
      ;(mesh.material as THREE.Material).dispose()
    },
    [mesh]
  )

  useFrame(() => {
    const time = (mesh.material as THREE.ShaderMaterial).uniforms.time
    if (time) time.value += 0.01
  })

  return <primitive object={mesh} />
}

/** `fxhash` pins a specific flower (e.g. a minted one); omit for a random one. */
export function Y2KFlowerSketch({ fxhash }: { fxhash?: string } = {}) {
  const [src, setSrc] = useState<ShaderParkSource | null>(null)
  const [error, setError] = useState<unknown>(null)
  useEffect(() => {
    let cancelled = false
    loadShaderPark()
      .then((sp) => { if (!cancelled) setSrc(generateFlower(sp, fxhash ?? randomFxhash())) })
      .catch((err) => { if (!cancelled) setError(err) })
    return () => { cancelled = true }
  }, [fxhash])
  // Let the intro's error boundary handle a failure to load.
  if (error) throw error

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(#222, #000)' }}>
      <Canvas
        legacy
        linear
        flat
        camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 0, 2] }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
      >
        {src && <Flower src={src} />}
        <TrackballControls rotateSpeed={5} zoomSpeed={1.2} noZoom dynamicDampingFactor={0.05} />
      </Canvas>
    </div>
  )
}
