import { useEffect, useRef } from 'react'
import { IS_MOBILE, requestMotionPermission } from './mobile'

/** The phone's tilt from its motion sensors, each axis from -1 to 1: x is
 *  tilting left/right, y is tilting toward/away from you, relative to how
 *  it was held when the page opened. Stays 0 on computers. iPhones only
 *  share motion after a tap, so the first tap asks for permission. */
export function useTilt() {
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
      const clamp = (v: number) => Math.max(-1, Math.min(1, v / 40))
      // Smooth out the sensor's jitter.
      const t = tilt.current
      t.x += (clamp(side) - t.x) * 0.1
      t.y += (clamp(forward - rest) - t.y) * 0.1
    }
    // Listen straight away: Android sends motion without asking, and on
    // iPhone it starts once allowed (the intro asks on every Next tap; a
    // tap on the page asks too, in case it's the first page).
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
