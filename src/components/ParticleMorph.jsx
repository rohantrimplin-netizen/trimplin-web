import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { SHAPES, PAGE_ART } from './heroShapes.js'

/* =====================================================================
   Particle morph: a swarm of glowing particles in Trimplin's colours
   drifts in like dust, assembles into a 3D shape, holds it while it turns,
   then bursts apart and re-forms into the next shape for that page.
   Particles shy away from the cursor. Pauses when off-screen.
   ===================================================================== */

const HOLD_MS = 5200
const DUST_SHARE = 0.12
// lime (top) → green → cyan → blue → navy-blue (bottom), like the logo
const PALETTE = ['#d6ff4a', '#7fe04a', '#12d39a', '#04d6ef', '#2a8fe0']

function makeSprite(color) {
  const s = 32
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  grd.addColorStop(0, '#ffffff')
  grd.addColorStop(0.18, color)
  grd.addColorStop(0.45, color + '55')
  grd.addColorStop(1, color + '00')
  g.fillStyle = grd
  g.fillRect(0, 0, s, s)
  return c
}

const rand = (a, b) => a + Math.random() * (b - a)

function sampleSphere(n) {
  const out = new Float32Array(n * 3)
  const R = 0.88
  for (let i = 0; i < n; i++) {
    const r = Math.random()
    let lat, lon
    if (r < 0.5) { lat = (Math.floor(rand(0, 7)) - 3) * (Math.PI / 8); lon = rand(0, Math.PI * 2) }
    else if (r < 0.85) { lon = Math.floor(rand(0, 12)) * (Math.PI / 6); lat = rand(-Math.PI / 2, Math.PI / 2) }
    else { lat = Math.asin(rand(-1, 1)); lon = rand(0, Math.PI * 2) }
    out[i * 3] = R * Math.cos(lat) * Math.cos(lon)
    out[i * 3 + 1] = -R * Math.sin(lat)
    out[i * 3 + 2] = R * Math.cos(lat) * Math.sin(lon)
  }
  return out
}

function sampleShape(spec, n) {
  if (spec.sphere) return sampleSphere(n)
  const S = 2 // 200 × 200 raster of the 100 × 100 shape
  const c = document.createElement('canvas')
  c.width = c.height = 100 * S
  const g = c.getContext('2d', { willReadFrequently: true })
  g.scale(S, S)
  g.fillStyle = g.strokeStyle = '#fff'
  g.lineCap = g.lineJoin = 'round'
  g.lineWidth = spec.lw || 6
  if (spec.text) {
    let size = 120
    g.font = `800 ${size}px Sora, system-ui, sans-serif`
    const w = g.measureText(spec.text).width
    if (w > 92) size = (size * 92) / w
    g.font = `800 ${size}px Sora, system-ui, sans-serif`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(spec.text, 50, 54)
  }
  if (spec.fill) g.fill(new Path2D(spec.fill), spec.rule || 'nonzero')
  if (spec.stroke) g.stroke(new Path2D(spec.stroke))
  if (spec.cut) {
    g.globalCompositeOperation = 'destination-out'
    g.stroke(new Path2D(spec.cut))
    if (spec.cutFill) g.fill(new Path2D(spec.cutFill))
  }
  const { data } = g.getImageData(0, 0, c.width, c.height)
  const pts = []
  for (let y = 0; y < c.height; y += 1) {
    for (let x = 0; x < c.width; x += 1) if (data[(y * c.width + x) * 4 + 3] > 120) pts.push(x / S, y / S)
  }
  // centre the drawn shape (glyphs like quote marks sit off-centre)
  let x0 = 100, x1 = 0, y0 = 100, y1 = 0
  for (let i = 0; i < pts.length; i += 2) {
    x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1])
  }
  const mx = pts.length ? (x0 + x1) / 2 : 50, my = pts.length ? (y0 + y1) / 2 : 50
  const out = new Float32Array(n * 3)
  const m = pts.length / 2 || 1
  for (let i = 0; i < n; i++) {
    const k = Math.floor(Math.random() * m) * 2
    out[i * 3] = ((pts[k] ?? 50) - mx) / 52 + rand(-0.004, 0.004)
    out[i * 3 + 1] = ((pts[k + 1] ?? 50) - my) / 52 + rand(-0.004, 0.004)
    out[i * 3 + 2] = rand(-0.07, 0.07) // a little depth so it reads as solid when it turns
  }
  return out
}

export default function ParticleMorph({ art = 'about' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()
  const seq = PAGE_ART[art] || PAGE_ART.about
  const [active, setActive] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    let raf = 0
    let alive = true
    let visible = true
    let W = 0, H = 0, dpr = 1

    const small = window.matchMedia('(max-width: 760px)').matches
    const N = small ? 650 : 1300
    const DUST = Math.floor(N * DUST_SHARE)
    const sprites = PALETTE.map(makeSprite)

    // particle state
    const pos = new Float32Array(N * 3)
    const vel = new Float32Array(N * 3)
    const spring = new Float32Array(N)
    const phase = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      pos[i * 3] = rand(-3, 3); pos[i * 3 + 1] = rand(-2.2, 2.2); pos[i * 3 + 2] = rand(-2, 2)
      spring[i] = rand(0.028, 0.06)
      phase[i] = rand(0, Math.PI * 2)
    }

    let targets = []
    let shapeIdx = 0
    let shapeStart = performance.now()
    const pointer = { x: -9999, y: -9999 }

    const resize = () => {
      const r = wrap.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width; H = r.height
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px'
    }

    const burst = () => {
      for (let i = 0; i < N; i++) {
        const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
        const l = Math.hypot(x, y, z) || 1
        const f = rand(0.02, 0.06)
        vel[i * 3] += (x / l) * f + rand(-0.02, 0.02) - y * 0.025
        vel[i * 3 + 1] += (y / l) * f + rand(-0.02, 0.02) + x * 0.025
        vel[i * 3 + 2] += (z / l) * f + rand(-0.02, 0.02)
      }
    }

    const frame = (now) => {
      if (!alive) return
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) return

      if (!reduce && now - shapeStart > HOLD_MS) {
        shapeIdx = (shapeIdx + 1) % targets.length
        shapeStart = now
        burst()
        setActive(shapeIdx)
      }
      const T = targets[shapeIdx]
      const t = now / 1000
      const isSphere = SHAPES[seq[shapeIdx][0]]?.sphere
      const ay = isSphere ? t * 0.35 : Math.sin(t * 0.55) * 0.5
      const ax = isSphere ? -0.32 : Math.sin(t * 0.37) * 0.12
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax)
      const scale = Math.min(W, H) * 0.4
      const ox = W / 2, oy = H * 0.47
      const D = 3.2

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'lighter'

      for (let i = 0; i < N; i++) {
        const j = i * 3
        let tx, ty, tz
        if (i < DUST) {
          // free-floating dust drifting slowly around the shape
          const a = t * 0.08 + phase[i] * 3
          const r = 1.15 + (i % 7) * 0.09
          tx = Math.cos(a) * r; ty = Math.sin(a * 1.3 + phase[i]) * 0.9; tz = Math.sin(a) * r
        } else {
          const w = Math.sin(t * 1.6 + phase[i]) * 0.006
          tx = T[j] + w; ty = T[j + 1] + w; tz = T[j + 2]
        }
        const k = reduce ? 1 : spring[i]
        vel[j] = (vel[j] + (tx - pos[j]) * k) * 0.88
        vel[j + 1] = (vel[j + 1] + (ty - pos[j + 1]) * k) * 0.88
        vel[j + 2] = (vel[j + 2] + (tz - pos[j + 2]) * k) * 0.88

        // rotate into view
        const x0 = pos[j], y0 = pos[j + 1], z0 = pos[j + 2]
        const x1 = x0 * cy + z0 * sy
        const z1 = -x0 * sy + z0 * cy
        const y2 = y0 * cx - z1 * sx
        const z2 = y0 * sx + z1 * cx
        const p = D / (D + z2)
        const px = ox + x1 * scale * p
        const py = oy + y2 * scale * p

        // cursor pushes particles away
        const dx = px - pointer.x, dy = py - pointer.y
        const d2 = dx * dx + dy * dy
        if (d2 < 8100) {
          const d = Math.sqrt(d2) || 1
          const f = (1 - d / 90) * 0.06
          vel[j] += (dx / d) * f; vel[j + 1] += (dy / d) * f
        }

        pos[j] += vel[j]; pos[j + 1] += vel[j + 1]; pos[j + 2] += vel[j + 2]

        const depth = Math.min(Math.max((z2 + 1) / 2, 0), 1) // 0 front … 1 back
        const ci = Math.min(PALETTE.length - 1, Math.max(0, Math.floor(((py - (oy - scale)) / (scale * 2)) * PALETTE.length)))
        const size = (i < DUST ? 5 : 8.5) * p * (small ? 0.85 : 1)
        ctx.globalAlpha = (i < DUST ? 0.35 : 0.95) * (1 - depth * 0.65)
        ctx.drawImage(sprites[ci], px - size / 2, py - size / 2, size, size)
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const onLeave = () => { pointer.x = pointer.y = -9999 }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(wrap)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    // wait for the heading font so text shapes sample with the right glyphs
    const fontsReady = document.fonts?.load ? document.fonts.load('800 80px Sora').catch(() => {}) : Promise.resolve()
    fontsReady.then(() => {
      if (!alive) return
      targets = seq.map(([key]) => sampleShape(SHAPES[key] || SHAPES.globe, N))
      if (reduce) for (let i = 0; i < N * 3; i++) pos[i] = targets[0][i]
      resize()
      shapeStart = performance.now()
      raf = requestAnimationFrame(frame)
    })

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [art, reduce]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ph-art" ref={wrapRef} aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="ph-art-caption">
        <span className="ph-art-dots">
          {seq.map((s, i) => <i key={s[0] + i} className={i === active ? 'on' : ''} />)}
        </span>
        <span key={active} className="ph-art-label">{seq[active][1]}</span>
      </div>
    </div>
  )
}
