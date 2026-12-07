import * as THREE from 'three'

// The net art sketches were written for three.js r79–r87, before
// physically based lighting. Modern three.js lights fall off differently,
// so a light with the same numbers looks much darker or harsher. These
// helpers bring back the old behaviour for the sketches only:
//
//  - point lights: multiply the old intensity by PI (old three.js scaled
//    irradiance by PI internally) and use decay 1 (the old default).
//  - materials: swap in the old linear-to-cutoff distance falloff.
//
// Colour handling is matched separately by rendering the sketches with
// <Canvas legacy linear flat> (no colour management, no tone mapping).

export const LEGACY_DECAY = 1

export function legacyIntensity(oldIntensity: number) {
  return oldIntensity * Math.PI
}

const LEGACY_ATTENUATION = `float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
}
`

let legacyChunk: string | null = null
function getLegacyLightsChunk() {
  if (legacyChunk) return legacyChunk
  const original = THREE.ShaderChunk.lights_pars_begin
  const patched = original.replace(/float getDistanceAttenuation\([\s\S]*?\n}\n/, LEGACY_ATTENUATION)
  if (patched === original) {
    console.warn('legacyLights: could not patch getDistanceAttenuation; lighting will differ')
  }
  legacyChunk = patched
  return legacyChunk
}

/** Make a lit material use the old (pre-r155) point light distance falloff. */
export function applyLegacyLighting<T extends THREE.Material>(material: T): T {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_pars_begin>',
      getLegacyLightsChunk()
    )
  }
  material.customProgramCacheKey = () => 'legacy-lights'
  material.needsUpdate = true
  return material
}

/** A colour from a hex value, used as-is (no sRGB → linear conversion). */
export function rawColor(hex: number) {
  return new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace)
}
