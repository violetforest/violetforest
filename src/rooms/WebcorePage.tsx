import { useContext } from 'react'
import { PageReadyContext } from '../sketches/ready'

// Webcore in the intro. It's a large standalone page (its own three.js
// from a CDN, pointer-lock walking, a second page it moves on to), so it
// runs in a frame as it does at /webcore; the intro's Next sits on top.
const SRC = `${import.meta.env.BASE_URL}webcore/index.html`

/** Files to fetch ahead of time when this page is up next. */
export const PRELOAD = [SRC]

export function WebcorePage() {
  const ready = useContext(PageReadyContext)
  return (
    <iframe
      src={SRC}
      title="webcore"
      // Ready once the frame has loaded, plus a moment for its first frames.
      onLoad={() => setTimeout(ready, 400)}
      allow="fullscreen; xr-spatial-tracking"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, background: '#000' }}
    />
  )
}
