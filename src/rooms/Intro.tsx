import { useState } from 'react'
import { NetArtIframe } from '../components/NetArtIframe'

// Entry page shown before the /home hallway: steps through a few of these
// in random order (no repeats), then Next continues on to the hallway.
// Static sketches live under public/; /listening is the app's own
// SoundCloud likes page. `bg` is the colour the page fades in from while it
// loads: white for the SoundCloud page, black for the sketches.
const BASE = import.meta.env.BASE_URL
const INTRO_PAGES = [
  { title: 'lipstick-hallway', bg: '#000', src: `${BASE}lipstick-hallway/index.html` },
  { title: 'tones', bg: '#000', src: `${BASE}tones/index.html` },
  { title: 'sludge-flower', bg: '#000', src: `${BASE}sludge-flower/index.html` },
  { title: 'listening', bg: '#fff', src: `${BASE}listening` },
]

const STEPS = 3
const LAST = 'lipstick-hallway'

function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function Intro() {
  // Random pages first, then lipstick-hallway always last, right before
  // the /home hallway.
  const [pages] = useState(() => {
    const last = INTRO_PAGES.find((p) => p.title === LAST)!
    const rest = INTRO_PAGES.filter((p) => p.title !== LAST)
    return [...shuffle(rest).slice(0, STEPS - 1), last]
  })
  const [step, setStep] = useState(0)
  const page = pages[step]
  const isLast = step === pages.length - 1
  return (
    <>
      {/* Solid backdrop under the fade-in so nothing else shows through. */}
      <div style={{ position: 'fixed', inset: 0, background: page.bg }} />
      <NetArtIframe
        key={page.title}
        src={page.src}
        title={page.title}
        backdrop={page.bg}
        nextDark={page.bg === '#fff'}
        nextTo="/home"
        nextTopRight
        onNext={isLast ? undefined : () => setStep((s) => s + 1)}
      />
    </>
  )
}
