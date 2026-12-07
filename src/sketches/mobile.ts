/** Phones and tablets: a touchscreen as the main pointer. */
export const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

type WithPermission = { requestPermission?: () => Promise<string> }

/** iPhones only share motion (tilt) after the visitor allows it, and the
 *  browser only asks during a tap. Call this from any tap; elsewhere it
 *  does nothing. Once allowed, it stays allowed for the visit. */
export function requestMotionPermission() {
  if (!IS_MOBILE || typeof DeviceOrientationEvent === 'undefined') return
  const request = (DeviceOrientationEvent as unknown as WithPermission).requestPermission
  if (typeof request === 'function') request.call(DeviceOrientationEvent).catch(() => {})
}
