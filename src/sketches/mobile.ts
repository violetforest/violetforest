/** Phones and tablets: a touchscreen as the main pointer. */
export const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
