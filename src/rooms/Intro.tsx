import { useState } from 'react'
import { NetArtIframe } from '../components/NetArtIframe'

// Entry page shown before the /home hallway: steps through a few of these
// in random order (no repeats), then Next continues on to the hallway.
// Static sketches live under public/; /listening is the app's own
// SoundCloud likes page.
const BASE = import.meta.env.BASE_URL
const INTRO_PAGES = [
  { title: 'lipstick-hallway', src: `${BASE}lipstick-hallway/index.html` },
  { title: 'tones', src: `${BASE}tones/index.html` },
  { title: 'sludge-flower', src: `${BASE}sludge-flower/index.html` },
  { title: 'listening', src: `${BASE}listening` },
]

const STEPS = 3

function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function Intro() {
  const [pages] = useState(() => shuffle(INTRO_PAGES).slice(0, STEPS))
  const [step, setStep] = useState(0)
  const page = pages[step]
  const isLast = step === pages.length - 1
  return (
    <NetArtIframe
      key={page.title}
      src={page.src}
      title={page.title}
      nextTo="/home"
      nextTopRight
      onNext={isLast ? undefined : () => setStep((s) => s + 1)}
    />
  )
}
