import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { startLetterFall } from './letterFall'

const { request, status, response } = profile.hero.screen
const entries = Object.entries(response)
const LINES = [
  '{',
  ...entries.map(([key, value], i) => `  "${key}": ${JSON.stringify(value).replace(/","/g, '", "')}${i < entries.length - 1 ? ',' : ''}`),
  '}',
]
const LETTERS = [request, status, ...LINES].join('').replace(/\s/g, '')

// One string per key; a number after ":" is the key's relative width (default 1).
const KEY_ROWS = [
  'esc:1.5 F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 _',
  '` 1 2 3 4 5 6 7 8 9 0 - = ⌫:1.5',
  '⇥:1.5 Q W E R T Y U I O P [ ] \\',
  '⇪:1.75 A S D F G H J K L ; \' ⏎:1.75',
  '⇧:2.25 Z X C V B N M , . / ⇧:2.25',
  'fn ⌃ ⌥ ⌘:1.25 _:5 ⌘:1.25 ⌥ ◂ ▴ ▸',
].map(row => row.split(' ').map(key => {
  const [label, width] = key.split(':')
  return { label: label === '_' ? '' : label, width: Number(width ?? 1) }
}))

// Five narrow strips per front corner bend the side wall around the rounded deck.
const CORNER_ANGLES = [9, 27, 45, 63, 81]

/**
 * Laptop built from CSS 3D panels. Scrolling through the hero turns and closes it (--p goes 0 to 1);
 * while it is open, letters pour off the screen.
 */
export default function Laptop() {
  const rootRef = useRef<HTMLDivElement>(null)
  const screenRef = useRef<HTMLCanvasElement>(null)
  const deckRef = useRef<HTMLCanvasElement>(null)
  const fallRef = useRef<HTMLCanvasElement>(null)
  const progress = useRef(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    const hero = root?.closest<HTMLElement>('.hero')
    if (!root || !hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      progress.current = Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.55), 0), 1)
      root.style.setProperty('--p', progress.current.toFixed(4))
    }
    const onScroll = () => { raf ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const canvases = [screenRef.current, deckRef.current, fallRef.current]
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!canvases.every(c => c !== null)) return
    return startLetterFall(canvases, LETTERS, () => progress.current < 0.5)
  }, [paused])

  return (
    <>
      <div ref={rootRef} className="laptop" aria-hidden="true">
        <div className="laptop__stage">
          <div className="laptop__body">
            <div className="laptop__deck">
              <div className="laptop__hinge" />
              <div className="laptop__speaker laptop__speaker--left" />
              <div className="laptop__speaker laptop__speaker--right" />
              <div className="laptop__keys">
                {KEY_ROWS.map((row, r) => (
                  <div key={r} className="laptop__row">
                    {row.map((key, k) => (
                      <span key={k} className="laptop__key" style={{ flexGrow: key.width }}>{key.label}</span>
                    ))}
                  </div>
                ))}
              </div>
              <div className="laptop__trackpad" />
              <canvas ref={deckRef} className="laptop__letters" />
            </div>
            <div className="laptop__edge laptop__edge--front" />
            <div className="laptop__edge laptop__edge--back" />
            <div className="laptop__edge laptop__edge--left" />
            <div className="laptop__edge laptop__edge--right" />
            {[-1, 1].flatMap(side => CORNER_ANGLES.map(angle => (
              <div
                key={side * angle}
                className="laptop__corner"
                style={{ transform: `translateX(${side * 302}px) translateZ(392px) rotateY(${side * angle}deg) translateZ(17.8px)` }}
              />
            )))}
            <canvas ref={fallRef} className="laptop__letters laptop__fall" />
            <div className="laptop__lid">
              <div className="laptop__shell">{profile.brand.wordmark}</div>
              <div className="laptop__screen">
                <canvas ref={screenRef} className="laptop__letters" />
                <p className="laptop__request">
                  <span className="laptop__prompt">&gt; </span>
                  <span className="laptop__typed">{request}</span>
                </p>
                <p className="laptop__line"><span className="laptop__status">{status}</span></p>
                {LINES.map(line => <p key={line} className="laptop__line">{line}</p>)}
                <div className="laptop__notch" />
                <div className="laptop__glare" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="hero__pause" onClick={() => setPaused(p => !p)}>
        {paused ? 'Play animation' : 'Pause animation'}
      </button>
    </>
  )
}
