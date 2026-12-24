import { useEffect } from 'react'

const SELECTOR = [
  '.sh', '.tile', '.job', '.contact__buttons', '.more-row', '.demo-card',
  '.blog-card', '.service', '.case', '.faq__item',
].join(',')

/**
 * Fade-and-rise elements into view as they are scrolled to. Elements already on screen stay as they are,
 * because hiding them first would flash. Call it after useScrollPosition(), so the scroll position is final.
 */
export function useReveal(pathname: string) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const offScreen = [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter(el => {
      const { top, bottom } = el.getBoundingClientRect()
      return top >= window.innerHeight || bottom <= 0
    })
    for (const el of offScreen) {
      const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
      el.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`)
      el.classList.add('reveal')
      io.observe(el)
    }
    return () => io.disconnect()
  }, [pathname])
}
