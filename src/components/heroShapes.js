// Shapes the particle swarm assembles into on each inner page.
// Every shape is drawn in a 100 × 100 box and sampled into points:
//   text  – a glyph or word        fill / stroke – SVG path data
//   cut / cutFill – strokes / areas erased from the shape (e.g. a tick knocked out of a shield)
//   rule  – 'evenodd' to punch holes     sphere – a true 3D globe

const circle = (cx, cy, r) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0Z`

function gear(teeth = 10, ro = 46, ri = 36, hole = 15) {
  let d = ''
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const pts = [
      [ri, a], [ro, a + step * 0.12], [ro, a + step * 0.45], [ri, a + step * 0.57],
    ]
    pts.forEach(([r, t], k) => {
      d += `${i === 0 && k === 0 ? 'M' : 'L'}${(50 + r * Math.cos(t)).toFixed(1)} ${(50 + r * Math.sin(t)).toFixed(1)} `
    })
  }
  return d + 'Z ' + circle(50, 50, hole)
}

function star(points = 5, ro = 48, ri = 20) {
  let d = ''
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? ri : ro
    const t = -Math.PI / 2 + (i * Math.PI) / points
    d += `${i ? 'L' : 'M'}${(50 + r * Math.cos(t)).toFixed(1)} ${(54 + r * Math.sin(t)).toFixed(1)} `
  }
  return d + 'Z'
}

export const SHAPES = {
  globe: { sphere: true },
  pin: { fill: 'M50 4 C29 4 14 20 14 40 C14 64 50 96 50 96 C50 96 86 64 86 40 C86 20 71 4 50 4Z ' + circle(50, 39, 14), rule: 'evenodd' },
  ten: { text: '10' },
  users: {
    fill: circle(50, 26, 15) + ' M22 92 C22 64 34 50 50 50 C66 50 78 64 78 92Z ' + circle(18, 38, 10) + ' M0 88 C0 68 8 58 18 58 C24 58 28 60 31 64 C26 72 24 80 24 88Z ' + circle(82, 38, 10) + ' M100 88 C100 68 92 58 82 58 C76 58 72 60 69 64 C74 72 76 80 76 88Z',
  },

  openBook: {
    stroke: 'M50 24 C40 16 22 14 6 18 V82 C22 78 40 80 50 88 C60 80 78 78 94 82 V18 C78 14 60 16 50 24 V88 M16 32 C27 30 36 31 42 34 M16 46 C27 44 36 45 42 48 M16 60 C27 58 36 59 42 62 M58 34 C64 31 73 30 84 32 M58 48 C64 45 73 44 84 46 M58 62 C64 59 73 58 84 60',
    lw: 5,
  },
  journal: {
    stroke: 'M60 10 H24 a8 8 0 0 0 -8 8 V82 a8 8 0 0 0 8 8 H44 M28 30 H58 M28 44 H48 M28 58 H40 M60 10 a8 8 0 0 1 8 8 V34 ' + circle(66, 62, 17) + ' M78 75 L94 92',
    lw: 6,
  },
  nib: { fill: 'M50 4 L80 40 L64 94 H36 L20 40Z ' + circle(50, 50, 7) + ' M48.5 10 H51.5 V46 H48.5Z', rule: 'evenodd' },
  code: { text: '</>' },

  gear: { fill: gear(), rule: 'evenodd' },
  stairs: { fill: 'M4 94 H26 V74 H48 V54 H70 V34 H96 V94Z', stroke: 'M10 56 L52 16 M34 12 H56 V34', lw: 6 },
  check: { stroke: circle(50, 50, 42) + ' M28 52 L44 68 L74 36', lw: 7 },

  quote: { text: '“' },
  star: { fill: star() },
  heart: { fill: 'M50 90 C20 68 4 52 4 32 C4 18 15 8 29 8 C38 8 45 13 50 21 C55 13 62 8 71 8 C85 8 96 18 96 32 C96 52 80 68 50 90Z' },

  question: { text: '?' },
  bulb: { stroke: 'M50 6 C30 6 18 21 18 38 C18 52 28 60 34 68 V76 H66 V68 C72 60 82 52 82 38 C82 21 70 6 50 6Z M38 86 H62 M42 95 H58 M42 46 L50 56 L58 46 M50 56 V74', lw: 6 },

  pencil: { fill: 'M72 6 L94 28 L36 86 L8 94 L14 64Z', cut: 'M62 16 L84 38 M14 70 L30 86', lw: 5 },
  doc: { stroke: 'M18 4 H62 L84 26 V96 H18Z M62 4 V26 H84 M30 42 H72 M30 56 H72 M30 70 H72 M30 84 H56', lw: 5.5 },

  envelope: { stroke: 'M6 18 H94 V82 H6Z M6 20 L50 54 L94 20 M6 82 L38 46 M94 82 L62 46', lw: 6 },
  plane: { fill: 'M2 46 L98 6 L48 60Z M98 6 L72 94 L54 62Z M48 60 L52 86 L58 70Z' },
  chat: {
    fill: 'M50 8 C25 8 6 25 6 46 C6 58 12 68 22 75 L16 94 L40 82 C43 83 47 84 50 84 C75 84 94 67 94 46 C94 25 75 8 50 8Z ' + circle(30, 46, 6) + circle(50, 46, 6) + circle(70, 46, 6),
    rule: 'evenodd',
  },

  shield: { fill: 'M50 3 L88 17 V46 C88 70 71 87 50 97 C29 87 12 70 12 46 V17Z', cut: 'M31 50 L45 64 L70 36', lw: 9 },
  lock: { fill: 'M14 44 H86 V94 H14Z', stroke: 'M29 44 V30 C29 17 38 8 50 8 C62 8 71 17 71 30 V44', cut: 'M50 66 V80', cutFill: circle(50, 64, 7), lw: 8 },
  scale: {
    stroke: 'M50 6 V88 M28 92 H72 M10 22 H90 M10 22 L0 54 M10 22 L20 54 M90 22 L80 54 M90 22 L100 54',
    fill: 'M-1 54 H21 C21 66 -1 66 -1 54Z M79 54 H101 C101 66 79 66 79 54Z',
    lw: 4.5,
  },

  cap: { fill: 'M50 14 L98 36 L50 58 L2 36Z', stroke: 'M22 46 V68 C34 82 66 82 78 68 V46 M90 40 V70', lw: 6 },
  flask: {
    stroke: 'M34 6 H66 M41 6 V36 L13 84 C10 91 15 96 22 96 H78 C85 96 90 91 87 84 L59 36 V6',
    fill: 'M24 66 H76 L87 84 C90 91 85 96 78 96 H22 C15 96 10 91 13 84Z ' + circle(46, 50, 3) + circle(56, 40, 2),
    lw: 5,
  },
  palette: {
    fill: 'M50 6 C22 6 4 26 4 50 C4 75 24 94 50 94 C59 94 63 87 59 79 C55 71 61 65 69 65 H79 C90 65 96 56 96 46 C96 23 75 6 50 6Z ' + circle(26, 50, 7) + circle(36, 28, 7) + circle(60, 22, 7) + circle(79, 37, 7),
    rule: 'evenodd',
  },
  monitor: { stroke: 'M6 12 H94 V68 H6Z M40 68 L36 86 M60 68 L64 86 M26 88 H74 M38 28 L28 40 L38 52 M62 28 L72 40 L62 52 M55 24 L45 56', lw: 5.5 },
}

// The sequence each page cycles through: [shape, caption]
export const PAGE_ART = {
  about: [['globe', 'Across 17+ nations'], ['pin', 'Rooted in Kolkata'], ['ten', '10 years of growth'], ['users', 'People-powered']],
  services: [['openBook', 'Academic Writing'], ['journal', 'Journal Publication'], ['nib', 'Graphics Design'], ['code', 'IT & Development']],
  process: [['gear', 'Plan'], ['stairs', 'Execute'], ['check', 'Deliver']],
  testimonials: [['quote', 'Client stories'], ['star', 'Five-star care'], ['heart', '98% satisfaction']],
  faq: [['question', 'Ask anything'], ['bulb', 'Get clarity'], ['check', 'Answered']],
  blog: [['openBook', 'Read'], ['pencil', 'Write'], ['doc', 'Publish']],
  contact: [['envelope', 'Write to us'], ['plane', 'We reply fast'], ['chat', '24/7 support']],
  policy: [['shield', 'Protected'], ['lock', 'Confidential'], ['scale', 'Fair terms']],
  academic: [['cap', 'Research guidance'], ['openBook', 'Editing & formatting'], ['doc', 'Ready to submit']],
  journal: [['journal', 'Journal selection'], ['flask', 'Research ready'], ['check', 'Publication ready']],
  design: [['nib', 'Illustration'], ['palette', 'Colour & brand'], ['star', 'Standout visuals']],
  it: [['code', 'Development'], ['monitor', 'Web & apps'], ['gear', 'Automation']],
}
