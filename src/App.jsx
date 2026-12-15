import { useCallback, useEffect, useRef } from 'react'

const WORD = 'TEJUUUUUUUUU'
const PETAL_COUNT = 72
const WORDS_PER_PETAL = 34
const STEM_WORDS = 230
const LEAF_WORDS = 110
const TAU = Math.PI * 2
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const ease = (v) => { const x = clamp(v); return x * x * (3 - 2 * x) }
const rand = (seed) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function makeFlower() {
  const words = []
  let id = 0
  const add = (x, y, angle, color, delay, scale = 1) => {
    const a = rand(id + 4) * TAU
    const r = 2.4 + rand(id + 19) * 3.8
    words.push({ x, y, angle, color, delay, scale, sx: Math.cos(a) * r, sy: Math.sin(a) * r - 3, seed: rand(id + 33) * TAU })
    id++
  }

  // Nine overlapping rings create a layered peony/rose silhouette.
  for (let p = 0; p < PETAL_COUNT; p++) {
    const ring = Math.floor(p / 8)
    const slot = p % 8
    const angle = slot * TAU / 8 + ring * 0.19 + (ring % 2) * 0.12
    const length = 0.22 + (8 - ring) * 0.018
    const width = 0.105 + (8 - ring) * 0.009
    const root = 0.015 + ring * 0.018
    for (let j = 0; j < WORDS_PER_PETAL; j++) {
      const u = (j + 0.5) / WORDS_PER_PETAL
      const across = (rand(p * 1000 + j * 3) - 0.5) * 1.7
      const v = across * Math.sqrt(Math.max(0.08, 1 - Math.pow((u - 0.45) / 0.72, 2)))
      const along = root + u * length
      const side = v * width
      const x = Math.cos(angle) * along - Math.sin(angle) * side
      const y = Math.sin(angle) * along + Math.cos(angle) * side
      const tint = rand(id + p) 
      const color = tint > 0.84 ? '#ffd6e6' : tint > 0.48 ? '#ff9fc6' : '#ed6eaa'
      add(x, y, angle + (v * 0.2), color, 0.22 + ring * 0.045 + u * 0.17, 0.82 + rand(id) * 0.35)
    }
  }

  // A spiral of tightly packed words gives the centre its curled texture.
  for (let i = 0; i < 190; i++) {
    const t = i / 190
    const a = t * Math.PI * 11
    const r = 0.008 + t * 0.105
    add(Math.cos(a) * r, Math.sin(a) * r, a + Math.PI / 2, i % 4 ? '#ffb2d0' : '#ffe2c6', 0.3 + t * 0.25, 0.7 + t * 0.3)
  }

  // Three gently curved leaves, built from the same word particles.
  for (let leaf = 0; leaf < 3; leaf++) {
    const side = leaf === 1 ? -1 : 1
    const baseY = 0.53 + leaf * 0.105
    const angle = side * (leaf === 2 ? 0.72 : 0.94)
    for (let j = 0; j < LEAF_WORDS; j++) {
      const u = (j + 0.5) / LEAF_WORDS
      const across = (rand(leaf * 500 + j) - 0.5) * 2
      const len = 0.25 + (leaf === 2 ? 0.04 : 0)
      const x = side * (u * len) + Math.sin(u * Math.PI) * 0.025 * side
      const y = baseY - u * 0.09 + across * Math.sin(u * Math.PI) * 0.075
      add(x, y, angle + across * 0.35, rand(j + leaf * 70) > 0.45 ? '#9de6a5' : '#64c98c', 0.1 + u * 0.2, 0.76)
    }
  }

  // Stem follows a soft S curve from the floor to the bloom.
  for (let j = 0; j < STEM_WORDS; j++) {
    const u = (j + 0.5) / STEM_WORDS
    const x = -0.045 * Math.sin(u * Math.PI * 1.2) + 0.025 * u
    const y = 0.94 - u * 0.57
    add(x, y, -Math.PI / 2 + Math.sin(u * Math.PI) * 0.12, j % 5 ? '#75d79a' : '#b3edb3', 0.04 + u * 0.22, 0.7)
  }

  return words
}

const WORDS = makeFlower()

function makeDust() {
  return Array.from({ length: 180 }, (_, i) => ({
    x: rand(i + 900) * 2 - 1,
    y: rand(i + 1200) * 1.7 - 0.8,
    r: 0.5 + rand(i + 1500) * 1.5,
    phase: rand(i + 1800) * TAU,
    speed: 0.15 + rand(i + 2100) * 0.4
  }))
}

const DUST = makeDust()

export default function App() {
  const canvasRef = useRef(null)
  const replayRef = useRef(() => {})

  const drawScene = useCallback((canvas, elapsed) => {
    const ctx = canvas.getContext('2d', { alpha: false })
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = '#080509'
    ctx.fillRect(0, 0, w, h)

    const scale = Math.min(w, h) * 0.43
    const cx = w * 0.5
    const cy = h * 0.425
    const progress = clamp(elapsed / 30)
    const bloom = ease((elapsed - 9) / 14)
    const stemGrow = ease((elapsed - 1) / 12)
    const assemble = ease((elapsed - 0.2) / 23)

    // Atmospheric halo behind the forming flower.
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.15)
    halo.addColorStop(0, `rgba(126, 35, 82, ${0.14 + bloom * 0.11})`)
    halo.addColorStop(0.48, 'rgba(72, 22, 53, 0.09)')
    halo.addColorStop(1, 'rgba(8, 5, 9, 0)')
    ctx.fillStyle = halo
    ctx.fillRect(0, 0, w, h)

    // Floating amber and rose dust.
    for (const d of DUST) {
      const x = cx + d.x * scale * 1.45 + Math.sin(elapsed * d.speed + d.phase) * 8
      const y = cy + d.y * scale * 1.2 - ((elapsed * 5 * d.speed) % (scale * 1.7))
      const alpha = (0.15 + 0.35 * (0.5 + 0.5 * Math.sin(elapsed + d.phase))) * (0.4 + progress * 0.6)
      ctx.beginPath()
      ctx.fillStyle = `rgba(255, 202, 177, ${alpha})`
      ctx.arc(x, y, d.r, 0, TAU)
      ctx.fill()
    }

    // Reflection: a soft, inverted echo beneath the bloom.
    ctx.save()
    ctx.translate(0, cy * 2 + scale * 0.92)
    ctx.scale(1, -0.42)
    ctx.globalAlpha = 0.13 * bloom
    drawWords(ctx, cx, cy, scale, elapsed, assemble, bloom, stemGrow, true)
    ctx.restore()

    drawWords(ctx, cx, cy, scale, elapsed, assemble, bloom, stemGrow, false)

    // A low, glossy horizon catches the glow.
    const floorY = cy + scale * 0.94
    const floor = ctx.createLinearGradient(0, floorY, 0, h)
    floor.addColorStop(0, 'rgba(255, 117, 174, 0.10)')
    floor.addColorStop(0.12, 'rgba(255, 117, 174, 0.025)')
    floor.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = floor
    ctx.fillRect(0, floorY, w, h - floorY)

    const vignette = ctx.createRadialGradient(cx, cy, scale * 0.4, cx, cy, Math.max(w, h) * 0.72)
    vignette.addColorStop(0, 'rgba(0,0,0,0)')
    vignette.addColorStop(1, 'rgba(0,0,0,0.52)')
    ctx.fillStyle = vignette
    ctx.fillRect(0, 0, w, h)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let frame = 0
    let start = performance.now()
    let paused = false

    const replay = () => { start = performance.now(); paused = false }
    replayRef.current = replay

    const onKey = (event) => {
      if (event.key.toLowerCase() === 'r') replay()
    }
    window.addEventListener('keydown', onKey)
    const onVisibility = () => { if (!document.hidden && paused) replay() }
    document.addEventListener('visibilitychange', onVisibility)

    const render = (now) => {
      if (!paused) drawScene(canvas, Math.min((now - start) / 1000, 30))
      if ((now - start) / 1000 >= 30) paused = true
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [drawScene])

  const replay = () => replayRef.current()

  return (
    <main className="stage" onClick={replay} aria-label="A flower made of the word Teju">
      <canvas ref={canvasRef} />
      <div className="vignette" />
      <div className="hint">press R to bloom again</div>
      <div className="signature">every word is for you · teju</div>
    </main>
  )
}

function drawWords(ctx, cx, cy, scale, elapsed, assemble, bloom, stemGrow, reflection) {
  const time = elapsed
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 8px "Cormorant Garamond", Georgia, serif'

  for (let i = 0; i < WORDS.length; i++) {
    const word = WORDS[i]
    const local = clamp((assemble - word.delay * 0.42) / 0.78)
    const arrival = ease(local)
    const isStem = word.color.includes('d79') || word.color.includes('e6a') || word.color.includes('c98') || word.color.includes('edb')
    const growth = isStem ? stemGrow : bloom
    const reveal = isStem ? stemGrow : 0.16 + growth * 0.84
    const x = cx + (word.sx * (1 - arrival) + word.x * scale * arrival) * (isStem ? 1 : 0.72 + bloom * 0.28)
    const y = cy + (word.sy * (1 - arrival) + word.y * scale * arrival) * (isStem ? 1 : 0.45 + bloom * 0.55)
    const drift = Math.sin(time * 0.7 + word.seed) * 0.8 * arrival
    const petalOpen = isStem ? 1 : 0.18 + bloom * 0.82
    const alpha = (0.08 + arrival * 0.88) * (reflection ? 1 : reveal)
    if (alpha < 0.025) continue

    ctx.save()
    ctx.translate(x, y + drift)
    ctx.rotate(word.angle + Math.sin(time * 0.5 + word.seed) * 0.018)
    ctx.scale((0.22 + arrival * 0.78) * word.scale, petalOpen * word.scale)
    ctx.globalAlpha = alpha
    ctx.shadowBlur = reflection ? 0 : 7
    ctx.shadowColor = word.color
    ctx.fillStyle = word.color
    ctx.fillText(WORD, 0, 0)
    ctx.restore()
  }
}
