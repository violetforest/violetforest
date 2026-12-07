import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SceneReady } from './ready'

// React port of public/tones (2017): a cloud of random triangles that spins
// and shifts colour with the pointer, over a gradient that follows the
// pointer, playing a random sine tone on every move.

const vertexShader = `
precision mediump float;
precision mediump int;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
attribute vec3 position;
attribute vec4 color;
varying vec3 vPosition;
varying vec4 vColor;
void main() {
  vPosition = position;
  vColor = color;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 2 );
}
`

const fragmentShader = `
precision mediump float;
precision mediump int;
uniform float time;
varying vec3 vPosition;
varying vec4 vColor;
void main() {
  vec4 color = vec4( vColor );
  color.r += cos( vPosition.x * 4.0 * time ) * 0.5;
  gl_FragColor = color;
}
`

// Octave-0 frequencies; each octave up doubles.
const NOTE_BASE: Record<string, number> = { c: 16.351, d: 18.354, e: 20.601, f: 21.827 }
const NOTES = ['c', 'd', 'e', 'f']

type Pointer = { x: number; y: number }

function makeToneGenerator() {
  let ctx: AudioContext | null = null
  const context = () => {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctx = new AC()
    }
    return ctx
  }
  return {
    resume() {
      const c = context()
      if (c.state === 'suspended') c.resume().catch(() => {})
    },
    playRandom() {
      const c = context()
      if (c.state !== 'running') return
      const note = NOTES[Math.floor(Math.random() * NOTES.length)]
      const octave = Math.floor(Math.random() * 10)
      const freq = NOTE_BASE[note] * Math.pow(2, octave)
      // Same envelope as the original: 1ms attack, 100ms release, volume 0.1.
      const attack = 1, release = 100, volume = 0.1
      const envelope = c.createGain()
      envelope.connect(c.destination)
      envelope.gain.setValueAtTime(0, c.currentTime)
      envelope.gain.setTargetAtTime(volume, c.currentTime, attack / 1000)
      envelope.gain.setTargetAtTime(0, c.currentTime + attack / 1000, release / 1000)
      const osc = c.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, c.currentTime)
      osc.connect(envelope)
      osc.start()
      setTimeout(() => {
        osc.stop()
        osc.disconnect()
        envelope.disconnect()
      }, attack + release)
    },
    close() {
      ctx?.close().catch(() => {})
      ctx = null
    },
  }
}

function Triangles({ pointer }: { pointer: React.MutableRefObject<Pointer> }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const { camera, scene } = useThree()

  const { geometry, material } = useMemo(() => {
    const goldenRatio = (Math.sqrt(5) + 1) / 2 - 1
    const goldenAngle = goldenRatio + Math.PI * 2
    const triangles = 500
    const vertices = new Float32Array(triangles * 3 * 3)
    for (let i = 0; i < triangles * 3 * 3; i += 20) {
      vertices[i] = Math.sin(Math.random() * goldenAngle)
      vertices[i + 1] = Math.sin(Math.random() * goldenAngle)
      vertices[i + 2] = Math.cos(Math.random() * goldenAngle)
      vertices[i + 3] = Math.cos(Math.random() * goldenAngle)
    }
    const colors = new Uint8Array(triangles * 3 * 4)
    for (let i = 0; i < triangles * 3 * 3; i += 4) {
      colors[i] = Math.random() * 255
      colors[i + 1] = Math.random() * 255
      colors[i + 2] = Math.random() * 255
      colors[i + 3] = Math.random() * 255
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4, true))
    const material = new THREE.RawShaderMaterial({
      uniforms: { time: { value: 1.0 } },
      vertexShader,
      fragmentShader,
      side: THREE.DoubleSide,
      transparent: true,
    })
    return { geometry, material }
  }, [])

  useEffect(() => () => { geometry.dispose(); material.dispose() }, [geometry, material])

  useFrame(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const time = performance.now()
    const { x: mouseX, y: mouseY } = pointer.current
    mesh.rotation.y = (time / 100000) * (mouseY / 10)
    mesh.rotation.x = (time / 100000) * (mouseX / 200)
    material.uniforms.time.value = (time / 100000) * mouseX
    camera.position.x = -(mouseX / 600)
    camera.position.y = mouseY / 300
    camera.lookAt(scene.position)
  })

  return <mesh ref={meshRef} geometry={geometry} material={material} />
}

/** Files to fetch ahead of time when this page is up next. */
export const PRELOAD = [`${import.meta.env.BASE_URL}tones/hint.svg`]

export function TonesSketch() {
  // Pointer offset from the screen centre, for the triangles. Starts far
  // off-centre like the original so it spins before anyone moves.
  const pointer = useRef<Pointer>({ x: 1000, y: 1000 })
  const [gradient, setGradient] = useState(() => {
    const x = Math.random() * 255
    const y = Math.random() * 255
    return { deg: x / 5, start: `hsl(${x}, 100%, 75%)`, end: `hsl(${y}, 100%, 50%)` }
  })

  useEffect(() => {
    const tones = makeToneGenerator()
    const halfW = () => window.innerWidth / 2
    const halfH = () => window.innerHeight / 2

    const onMouseMove = (e: MouseEvent) => {
      tones.resume()
      pointer.current = { x: e.clientX - halfW(), y: e.clientY - halfH() }
      setGradient({
        deg: e.clientX / 5,
        start: `hsl(${e.clientX}, 100%, 75%)`,
        end: `hsl(${e.clientY}, 100%, 50%)`,
      })
      tones.playRandom()
    }
    const touchGradient = (t: Touch) => {
      const x = t.pageX
      setGradient({
        deg: x,
        start: `hsl(${x - halfW()}, 100%, 75%)`,
        end: `hsl(${x - halfH()}, 50%, 50%)`,
      })
    }
    const onTouchStart = (e: TouchEvent) => {
      tones.resume()
      if (e.touches.length > 1) {
        e.preventDefault()
        pointer.current = { x: e.touches[0].pageX - halfW(), y: e.touches[0].pageY - halfH() }
        touchGradient(e.touches[0])
      }
    }
    const onTouchMove = (e: TouchEvent) => {
      tones.resume()
      if (e.touches.length === 1) {
        e.preventDefault()
        pointer.current = { x: e.touches[0].pageX - halfW(), y: e.touches[0].pageY - halfH() }
        touchGradient(e.touches[0])
        tones.playRandom()
      }
    }
    const onDown = () => tones.resume()

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('touchstart', onTouchStart, { passive: false })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('pointerdown', onDown)
      tones.close()
    }
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        cursor: 'all-scroll',
        background: `linear-gradient(${gradient.deg}deg, ${gradient.start}, ${gradient.end})`,
      }}
    >
      <Canvas
        legacy
        linear
        flat
        camera={{ fov: 50, near: 1, far: 10, position: [0, 0, 2] }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Triangles pointer={pointer} />
        <SceneReady />
      </Canvas>
      <img
        src={`${import.meta.env.BASE_URL}tones/hint.svg`}
        alt=""
        draggable={false}
        style={{
          position: 'absolute',
          width: 75,
          height: 'auto',
          left: '50%',
          bottom: 10,
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
