import { createContext, useContext, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// Lets a page tell whoever shows it (the intro) that it's fully loaded and
// drawn, so it can fade in whole instead of models popping in one by one.
// Outside the intro nobody listens and this does nothing.
export const PageReadyContext = createContext<() => void>(() => {})

/** Signals the page is ready a couple of frames after it mounts, once
 *  shaders have compiled. Put it inside the Canvas, in the same Suspense
 *  boundary as the models it should wait for. */
export function SceneReady() {
  const ready = useContext(PageReadyContext)
  const frames = useRef(0)
  useFrame(() => {
    if (++frames.current === 3) ready()
  })
  return null
}

/** For pages without a canvas: ready as soon as `when` is true. */
export function usePageReady(when = true) {
  const ready = useContext(PageReadyContext)
  useEffect(() => {
    if (when) ready()
  }, [when, ready])
}

/** Warm the browser cache with a page's files ahead of time. */
export function prefetch(urls: string[]) {
  for (const url of urls) fetch(url).catch(() => {})
}
