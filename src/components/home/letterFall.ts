/** Unscaled size of one laptop panel; the CSS in laptop.css uses the same numbers. */
const WIDTH = 640
const PANEL = 410
const FALL = 560
const CELL = 20
const PANEL_ROWS = PANEL / CELL
const FALL_START = PANEL_ROWS * 2
const FALL_ROWS = 20
const DROPS_PER_COLUMN = 2
const FRAME_MS = 1000 / 30

interface Drop { x: number; pos: number; speed: number; length: number; seed: number }

/**
 * Letters run down the screen, along the keyboard and over the front edge.
 * Each canvas is one stretch of that path: [screen, deck, fall].
 * Returns a function that stops the animation.
 */
export function startLetterFall(canvases: HTMLCanvasElement[], letters: string, isActive: () => boolean) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const layers = canvases.map((canvas, i) => {
    const height = i === 2 ? FALL : PANEL
    canvas.width = WIDTH * ratio
    canvas.height = height * ratio
    const ctx = canvas.getContext('2d')!
    ctx.scale(ratio, ratio)
    ctx.font = '500 17px "Geist Mono Variable", monospace'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff'
    return { ctx, height }
  })
  const end = FALL_START + FALL_ROWS
  const reset = (drop: Drop, pos: number) => {
    drop.pos = pos
    drop.speed = 7 + Math.random() * 9
    drop.length = 9 + Math.floor(Math.random() * 12)
    drop.seed = Math.floor(Math.random() * 1000)
  }
  const drops = Array.from({ length: (WIDTH / CELL) * DROPS_PER_COLUMN }, (_, i) => {
    const drop: Drop = { x: ((i % (WIDTH / CELL)) + 0.5) * CELL, pos: 0, speed: 0, length: 0, seed: 0 }
    reset(drop, -Math.random() * 45)
    return drop
  })

  let raf = 0
  let last = performance.now()
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    if (now - last < FRAME_MS) return
    const dt = Math.min(now - last, 100) / 1000
    last = now
    if (!isActive()) return

    for (const { ctx, height } of layers) ctx.clearRect(0, 0, WIDTH, height)
    for (const drop of drops) {
      drop.pos += drop.speed * dt * (drop.pos > FALL_START ? 1.6 : 1)
      if (drop.pos - drop.length > end) reset(drop, -Math.random() * 12)
      for (let i = 0; i < drop.length; i++) {
        const row = drop.pos - i
        if (row < 0 || row > end) continue
        const layer = row < PANEL_ROWS ? 0 : row < FALL_START ? 1 : 2
        const fallen = row - FALL_START
        // Letters spread apart as they pick up speed over the edge.
        const y = layer === 2 ? fallen * CELL * (1 + fallen * 0.02) : (row - layer * PANEL_ROWS) * CELL
        const fade = 1 - i / drop.length
        const { ctx } = layers[layer]
        ctx.globalAlpha = layer === 0 ? fade * 0.2 : layer === 2 ? fade * (1 - fallen / FALL_ROWS) : fade * 0.85
        ctx.fillText(letters[(drop.seed + Math.floor(row)) % letters.length], drop.x, y)
      }
    }
  }
  raf = requestAnimationFrame(frame)
  return () => cancelAnimationFrame(raf)
}
