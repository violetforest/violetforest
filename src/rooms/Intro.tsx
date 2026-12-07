import { useState } from 'react'
import { NetArtIframe } from '../components/NetArtIframe'

// Entry page shown before the /home hallway: a random pick from these,
// with a Next link that continues on to the hallway. Static sketches live
// under public/; /listening is the app's own SoundCloud likes page.
const BASE = import.meta.env.BASE_URL
const INTRO_PAGES = [
  { title: 'lipstick-hallway', src: `${BASE}lipstick-hallway/index.html` },
  { title: 'tones', src: `${BASE}tones/index.html` },
  { title: 'sludge-flower', src: `${BASE}sludge-flower/index.html` },
  { title: 'listening', src: `${BASE}listening` },
]

export function Intro() {
  const [page] = useState(
    () => INTRO_PAGES[Math.floor(Math.random() * INTRO_PAGES.length)]
  )
  return (
    <NetArtIframe
      src={page.src}
      title={page.title}
      nextTo="/home"
      nextTopRight
    />
  )
}
