import { useEffect } from 'react'

const SELECTOR = [
  '.sh', '.tile', '.job', '.contact__buttons', '.more-row', '.demo-card',
  '.blog-card', '.service', '.case', '.faq__item',
].join(',')

/** Fade-and-rise elements into view as they are scrolled to. */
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
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(el => {
        const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
        el.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`)
        el.classList.add('reveal')
        io.observe(el)
      })
    })
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [pathname])
}
