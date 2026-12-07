import { Component as ReactComponent, lazy, Suspense, useState, type ComponentType, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { NextRandomLink } from '../components/NextRandomLink'

// Entry page shown before the /home hallway: steps through every piece in
// random order, lipstick last, then Next continues on to the hallway.
// Each page is a React component rendered in place (no iframes), loaded
// on demand. `bg` is the colour the page fades in from while it loads:
// white for the SoundCloud page, black for the sketches.
const TonesSketch = lazy(() => import('../sketches/Tones').then((m) => ({ default: m.TonesSketch })))
const SludgeFlowerSketch = lazy(() => import('../sketches/SludgeFlower').then((m) => ({ default: m.SludgeFlowerSketch })))
const LipstickHallwaySketch = lazy(() => import('../sketches/LipstickHallway').then((m) => ({ default: m.LipstickHallwaySketch })))
const Y2KFlowerSketch = lazy(() => import('../sketches/Y2KFlower').then((m) => ({ default: m.Y2KFlowerSketch })))
const FlowerMirrorSketch = lazy(() => import('../sketches/FlowerMirror').then((m) => ({ default: m.FlowerMirrorSketch })))
const HeartsSketch = lazy(() => import('../sketches/Hearts').then((m) => ({ default: m.HeartsSketch })))
const EmbeddedListening = lazy(() =>
  import('./Listening').then((m) => ({ default: () => <m.Listening embedded /> }))
)

// If one page fails (e.g. an asset can't load), show its blank backdrop
// instead of taking down the whole intro, so Next still works.
class PageBoundary extends ReactComponent<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error('Intro page failed to render', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

// `lightPage`: the page itself is pale, so Next is drawn in black.
type IntroPage = { title: string; bg: string; Component: ComponentType; lightPage?: boolean }

const INTRO_PAGES: IntroPage[] = [
  { title: 'lipstick-hallway', bg: '#000', Component: LipstickHallwaySketch },
  { title: 'tones', bg: '#000', Component: TonesSketch },
  { title: 'sludge-flower', bg: '#000', Component: SludgeFlowerSketch },
  { title: 'listening', bg: '#fff', Component: EmbeddedListening },
  { title: 'y2k-flower', bg: '#000', Component: Y2KFlowerSketch },
  { title: 'hearts', bg: '#000', Component: HeartsSketch },
  { title: 'flower-mirror', bg: '#000', Component: FlowerMirrorSketch, lightPage: true },
]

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
  // Every page in random order, then lipstick-hallway always last, right
  // before the /home hallway.
  const [pages] = useState(() => {
    const last = INTRO_PAGES.find((p) => p.title === LAST)!
    const rest = INTRO_PAGES.filter((p) => p.title !== LAST)
    return [...shuffle(rest), last]
  })
  const [step, setStep] = useState(0)
  const page = pages[step]
  const isLast = step === pages.length - 1
  const { Component } = page

  return (
    <>
      {/* Solid backdrop under the fade-in so nothing else shows through. */}
      <div style={{ position: 'fixed', inset: 0, background: page.bg }} />
      <motion.div
        key={page.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
        style={{ position: 'fixed', inset: 0, background: page.bg }}
      >
        <PageBoundary>
          <Suspense fallback={null}>
            <Component />
          </Suspense>
        </PageBoundary>
      </motion.div>
      <NextRandomLink
        to="/home"
        topRight
        dark={page.bg === '#fff' || !!page.lightPage}
        onNext={isLast ? undefined : () => setStep((s) => s + 1)}
      />
    </>
  )
}
