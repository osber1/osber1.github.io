import { useEffect, useRef } from 'react'
import type { Location } from 'react-router-dom'

const STORAGE_KEY = 'scroll-positions'

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

/** Scrolls to `top`, and tries again while late content (a post body) is still making the page taller. */
function restore(top: number) {
  const scroll = () => window.scrollTo({ top, left: 0, behavior: 'instant' })
  scroll()
  if (Math.abs(window.scrollY - top) < 2) return
  const stop = () => {
    observer.disconnect()
    clearTimeout(timer)
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.removeEventListener(type, stop)
  }
  const observer = new ResizeObserver(() => {
    scroll()
    if (Math.abs(window.scrollY - top) < 2) stop()
  })
  const timer = setTimeout(stop, 3000)
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.addEventListener(type, stop, { passive: true })
  observer.observe(document.body)
  return stop
}

/**
 * New pages open at the top or at their #section. Back, Forward and reload return to where the
 * visitor was. Each history entry gets its own id, because plain `#section` links have no router key.
 */
export function useScrollPosition(location: Location) {
  const positions = useRef<Record<string, number> | null>(null)
  positions.current ??= readPositions()
  const entry = useRef('')

  useEffect(() => {
    const saved = positions.current!
    history.scrollRestoration = 'manual'
    const onScroll = () => {
      if (entry.current) saved[entry.current] = window.scrollY
    }
    const onPageHide = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
      } catch {}
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', onPageHide)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', onPageHide)
    }
  }, [])

  useEffect(() => {
    let id: string | undefined = history.state?.scrollId
    if (!id) {
      id = Math.random().toString(36).slice(2)
      history.replaceState({ ...history.state, scrollId: id }, '')
    }
    entry.current = id
    const top = positions.current![id]
    if (top !== undefined) return restore(top)
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    let target = location.hash.slice(1)
    try {
      target = decodeURIComponent(target)
    } catch {}
    const raf = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView())
    return () => cancelAnimationFrame(raf)
  }, [location])
}
