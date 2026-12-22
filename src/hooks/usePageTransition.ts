import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router-dom'

/**
 * Returns the location to render. When the page changes, the switch is wrapped in a native
 * view transition where the browser supports it; otherwise it happens at once.
 */
export function usePageTransition() {
  const location = useLocation()
  const [shown, setShown] = useState(location)
  // The transition callback runs a moment later, so it must read the newest location.
  const latest = useRef(location)

  useLayoutEffect(() => {
    latest.current = location
    if (location === shown) return
    const animate =
      location.pathname !== shown.pathname &&
      typeof document.startViewTransition === 'function' &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!animate) {
      setShown(location)
      return
    }
    const transition = document.startViewTransition(() => flushSync(() => setShown(latest.current)))
    // Rejects when the transition is skipped, for example by another click. The page still updates.
    transition.ready.catch(() => {})
  }, [location, shown])

  return shown
}
