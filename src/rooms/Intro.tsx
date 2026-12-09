import { Component as ReactComponent, lazy, Suspense, useEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { NextRandomLink } from '../components/NextRandomLink'
import { PageReadyContext, prefetch, usePageReady } from '../sketches/ready'
import { requestMotionPermission } from '../sketches/mobile'

// Entry page shown before the /home hallway: steps through every piece in
// random order, lipstick last, then Next continues on to the hallway.
// Each page is a React component rendered in place (no iframes), loaded
// on demand. `bg` is the colour shown while a page loads: white for the
// SoundCloud page, black for the sketches. A page stays hidden until it
// says its models are loaded and drawn, then fades in whole; meanwhile the
// next page's code and files download in the background.

type PageModule = { PRELOAD?: string[] }
type IntroPage = {
  title: string
  bg: string
  /** Loads the page's code (and lists the files to fetch ahead of time). */
  load: () => Promise<PageModule>
  Component: ComponentType
  /** The page itself is pale, so Next is drawn in black. */
  lightPage?: boolean
  /** Where Next sits from the top, if the page has its own button there. */
  nextTop?: string
}

function page(
  title: string,
  bg: string,
  load: () => Promise<PageModule & Record<string, unknown>>,
  pick: (m: Record<string, unknown>) => ComponentType,
  extra: Partial<IntroPage> = {}
): IntroPage {
  return { title, bg, load, Component: lazy(() => load().then((m) => ({ default: pick(m) }))), ...extra }
}

// The SoundCloud page has no models to wait for: ready once it's up.
function EmbeddedListening({ Listening }: { Listening: ComponentType<{ embedded?: boolean }> }) {
  usePageReady()
  return <Listening embedded />
}

const INTRO_PAGES: IntroPage[] = [
  page('lipstick-hallway', '#000', () => import('../sketches/LipstickHallway'), (m) => m.LipstickHallwaySketch as ComponentType),
  page('tones', '#000', () => import('../sketches/Tones'), (m) => m.TonesSketch as ComponentType),
  page('sludge-flower', '#000', () => import('../sketches/SludgeFlower'), (m) => m.SludgeFlowerSketch as ComponentType),
  page('listening', '#fff', () => import('./Listening'), (m) => () => (
    <EmbeddedListening Listening={m.Listening as ComponentType<{ embedded?: boolean }>} />
  )),
  page('y2k-flower', '#000', () => import('../sketches/Y2KFlower'), (m) => m.Y2KFlowerSketch as ComponentType),
  page('hearts', '#000', () => import('../sketches/Hearts'), (m) => m.HeartsSketch as ComponentType),
  // Next goes below webcore's own "about" button in the corner.
  page('webcore', '#000', () => import('./WebcorePage'), (m) => m.WebcorePage as ComponentType, { nextTop: 'calc(3vh + 64px)' }),
  page('flower-mirror', '#000', () => import('../sketches/FlowerMirror'), (m) => m.FlowerMirrorSketch as ComponentType, { lightPage: true }),
]

// Show a page anyway if it hasn't said it's ready by then.
const READY_TIMEOUT_MS = 12000

// If one page fails (e.g. an asset can't load), show its blank backdrop
// instead of taking down the whole intro, so Next still works.
class PageBoundary extends ReactComponent<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error('Intro page failed to render', error)
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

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

  // Which step has said it's ready (so a new step starts hidden).
  const [readyStep, setReadyStep] = useState(-1)
  const ready = readyStep === step
  const markReady = useMemo(() => () => setReadyStep(step), [step])

  useEffect(() => {
    const timer = setTimeout(markReady, READY_TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [markReady])

  // Fetch the next page's code and files while this one is showing.
  useEffect(() => {
    const next = pages[step + 1]
    if (!next) return
    next.load().then((m) => prefetch(m.PRELOAD ?? [])).catch(() => {})
  }, [pages, step])

  return (
    <>
      {/* Solid backdrop under the fade-in so nothing else shows through. */}
      <div style={{ position: 'fixed', inset: 0, background: page.bg }} />
      <motion.div
        key={page.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
        style={{ position: 'fixed', inset: 0, background: page.bg }}
      >
        <PageBoundary onFail={markReady}>
          <PageReadyContext.Provider value={markReady}>
            <Suspense fallback={null}>
              <Component />
            </Suspense>
          </PageReadyContext.Provider>
        </PageBoundary>
      </motion.div>
      <NextRandomLink
        to="/home"
        topRight
        dark={page.bg === '#fff' || !!page.lightPage}
        top={page.nextTop}
        onNext={
          isLast
            ? undefined
            : () => {
                // A tap is when iPhones allow asking for tilt (sludge flower).
                requestMotionPermission()
                setStep((s) => s + 1)
              }
        }
      />
    </>
  )
}
