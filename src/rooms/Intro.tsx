import { useState } from 'react'
import { NetArtIframe } from '../components/NetArtIframe'

// Entry page shown before the /home hallway: a random net art sketch,
// with a Next link that continues on to the hallway.
const INTRO_SKETCHES = ['lipstick-hallway', 'tones', 'sludge-flower']

export function Intro() {
  const [sketch] = useState(
    () => INTRO_SKETCHES[Math.floor(Math.random() * INTRO_SKETCHES.length)]
  )
  return (
    <NetArtIframe
      src={`${import.meta.env.BASE_URL}${sketch}/index.html`}
      title={sketch}
      nextTo="/home"
      nextTop
    />
  )
}
