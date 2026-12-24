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

/** Moves focus without scrolling, so screen readers announce the new page and Tab continues from there. */
function moveFocus(el: HTMLElement | null) {
  if (!el) return
  el.tabIndex = -1
  el.focus({ preventScroll: true })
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
  const lastPath = useRef(location.pathname)

  useEffect(() => {
    const saved = positions.current!
    const takeOver = () => { history.scrollRestoration = 'manual' }
    takeOver()
    const onScroll = () => {
      if (entry.current) saved[entry.current] = window.scrollY
    }
    const onPageHide = () => {
      history.scrollRestoration = 'auto' // on reload the browser restores the ready-made HTML sooner than we can
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
      } catch {}
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', onPageHide)
    window.addEventListener('pageshow', takeOver)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', onPageHide)
      window.removeEventListener('pageshow', takeOver)
    }
  }, [])

  useEffect(() => {
    let id: string | undefined = history.state?.scrollId
    if (!id) {
      id = Math.random().toString(36).slice(2)
      history.replaceState({ ...history.state, scrollId: id }, '')
    }
    entry.current = id
    const pageChanged = lastPath.current !== location.pathname
    lastPath.current = location.pathname
    const top = positions.current![id]
    if (top !== undefined) return restore(top)
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      if (pageChanged) moveFocus(document.querySelector('h1'))
      return
    }
    let target = location.hash.slice(1)
    try {
      target = decodeURIComponent(target)
    } catch {}
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(target)
      el?.scrollIntoView()
      if (pageChanged) moveFocus(el)
    })
    return () => cancelAnimationFrame(raf)
  }, [location])
}
