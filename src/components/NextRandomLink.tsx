import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NET_ART_ROUTES = [
  '/lipstick',
  '/webcore',
  '/scroll-spiral',
  '/tones',
]

export function NextRandomLink({
  to: fixedTo,
  topRight = false,
  onNext,
  dark = false,
  top = '3vh',
}: { to?: string; topRight?: boolean; onNext?: () => void; dark?: boolean; top?: string } = {}) {
  // Light text for dark pages; dark text (dark = true) for light pages.
  const rgb = dark ? '0, 0, 0' : '255, 255, 255'

  const { pathname } = useLocation()

  const to = useMemo(() => {
    if (fixedTo) return fixedTo
    const others = NET_ART_ROUTES.filter((r) => r !== pathname)
    return others[Math.floor(Math.random() * others.length)]
  }, [pathname, fixedTo])

  return (
    <div
      style={{
        position: 'fixed',
        ...(topRight
          ? { top, right: '4vw', textAlign: 'right' as const }
          : { bottom: '3vh', left: 0, right: 0, textAlign: 'center' as const }),
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      <Link
        to={to}
        onClick={onNext ? (e) => { e.preventDefault(); onNext() } : undefined}
        style={{
          display: 'inline-block',
          pointerEvents: 'auto',
          fontFamily: '"VT323", "Menlo", ui-monospace, monospace',
          fontSize: 'clamp(32px, 3.4vw, 40px)',
          letterSpacing: '1px',
          color: `rgba(${rgb}, 0.7)`,
          textShadow: dark ? 'none' : '0 0 8px rgba(0, 0, 0, 0.6)',
          transition: 'color 200ms ease',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = `rgba(${rgb}, 1)` }}
        onMouseLeave={(e) => { e.currentTarget.style.color = `rgba(${rgb}, 0.7)` }}
      >
        Next
        <span style={{ animation: 'date-night-caret 0.9s steps(1) infinite', marginLeft: 6 }}>▌</span>
      </Link>
    </div>
  )
}
