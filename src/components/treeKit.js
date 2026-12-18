// Shared drawing helpers for the Trimplin-style trees (home hero + inner pages).
// Limbs are cubic Béziers P = [[x,y] × 4], drawn as filled, tapering shapes.

const pt = (P, t) => {
  const u = 1 - t
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t
  return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]]
}
const tan = (P, t) => {
  const u = 1 - t
  const x = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
  const y = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
  const l = Math.hypot(x, y) || 1
  return [x / l, y / l]
}
const f = (n) => n.toFixed(1)

// The limb's centre line, as an SVG path (for growth masks and flowing sap).
export const centre = (P) => `M${f(P[0][0])} ${f(P[0][1])} C${P.slice(1).map((p) => `${f(p[0])} ${f(p[1])}`).join(' ')}`

// A filled, tapering limb: width w0 at the start → w1 at the end, with a rounded tip.
export function limb(P, w0, w1, n = 36) {
  const L = [], R = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const [x, y] = pt(P, t)
    const [tx, ty] = tan(P, t)
    const w = (w0 + (w1 - w0) * Math.pow(t, 0.85)) / 2
    L.push([x - ty * w, y + tx * w])
    R.push([x + ty * w, y - tx * w])
  }
  const [ex, ey] = pt(P, 1)
  const [tx, ty] = tan(P, 1)
  const tip = [ex + tx * w1 * 0.8, ey + ty * w1 * 0.8]
  return (
    `M${f(L[0][0])} ${f(L[0][1])}` +
    L.slice(1).map((p) => ` L${f(p[0])} ${f(p[1])}`).join('') +
    ` Q${f(tip[0])} ${f(tip[1])} ${f(R[n][0])} ${f(R[n][1])}` +
    R.slice(0, n).reverse().map((p) => ` L${f(p[0])} ${f(p[1])}`).join('') +
    'Z'
  )
}

// Five leaves fanned around a blossoming tip: [x, y, rotation, scale].
export const rosette = ([x, y], base, s = 1) =>
  [-62, -28, 6, 40, 74].map((o, i) => [x, y, base + o, s * (i === 2 ? 1.15 : 0.9 + (i % 2) * 0.12)])

export const LEAF_D = 'M0 0 C6 -8 17 -10 28 -1 C19 8 7 8 0 0Z'
export const LEAF_RIB = 'M1.5 0 Q13 -1.6 26 -1'
