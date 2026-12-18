import { motion } from 'framer-motion'
import { Counter } from './ui.jsx'
import { stats } from '../data/site.js'

// Stats shown as the growth rings of a tree trunk.
export default function GrowthRings() {
  const rings = [210, 172, 134, 96, 58]
  return (
    <div className="rings-wrap">
      <div className="rings-visual" aria-hidden="true">
        <svg viewBox="0 0 460 460">
          <defs>
            <radialGradient id="ringCore">
              <stop offset="0" stopColor="#9ef0ac" />
              <stop offset="1" stopColor="#3a8590" />
            </radialGradient>
          </defs>
          {rings.map((r, i) => (
            <motion.circle
              key={r}
              cx="230" cy="230" r={r}
              fill="none"
              stroke={i % 2 ? '#3a8590' : '#6fd483'}
              strokeOpacity={0.25 + i * 0.12}
              strokeWidth={i === 0 ? 2 : 1.4}
              strokeDasharray={i % 2 ? '4 8' : '0'}
              initial={{ pathLength: 0, rotate: -90 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: i * 0.18 }}
            />
          ))}
          <circle cx="230" cy="230" r="30" fill="url(#ringCore)" />
          <text x="230" y="236" textAnchor="middle" fill="#06130f" fontWeight="800" fontSize="15">2017</text>
          {stats.map((s, i) => {
            const a = (-60 + i * 80) * (Math.PI / 180)
            const r = rings[i]
            return <circle key={i} cx={230 + Math.cos(a) * r} cy={230 + Math.sin(a) * r} r="7" fill="#c9ffd3" />
          })}
        </svg>
      </div>
      <div className="rings-stats">
        {stats.map((s, i) => (
          <div className="ring-stat" key={s.label}>
            <span className="ring-index">Ring {String(i + 1).padStart(2, '0')}</span>
            <strong><Counter value={s.value} decimals={s.decimals || 0} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
