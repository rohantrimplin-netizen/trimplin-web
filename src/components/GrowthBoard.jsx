import { motion } from 'framer-motion'
import Icon from './Icon.jsx'

// A product-style "workspace" mock-up showing how a project moves through
// Trimplin's process — inspired by modern SaaS landing pages.
const cols = [
  { name: 'Discover', color: '#9ef0ac', cards: [{ t: 'PhD thesis — scope call', tag: 'Academic', p: 20 }, { t: 'LMS portal requirements', tag: 'IT', p: 35 }] },
  { name: 'Plan', color: '#6fd483', cards: [{ t: 'Scopus journal shortlist', tag: 'Journal', p: 55 }, { t: 'Brand style guide', tag: 'Design', p: 40 }] },
  { name: 'Build & Edit', color: '#4fae8e', cards: [{ t: 'Chapter 3 — line editing', tag: 'Academic', p: 72 }, { t: 'Research dashboard sprint', tag: 'IT', p: 64 }, { t: 'Graphical abstract v2', tag: 'Design', p: 80 }] },
  { name: 'Deliver', color: '#3a8590', cards: [{ t: 'Reviewer response letter', tag: 'Journal', p: 100 }, { t: 'Plagiarism report', tag: 'QA', p: 100 }] },
]

export default function GrowthBoard() {
  return (
    <motion.div
      className="board"
      initial={{ opacity: 0, y: 60, rotateX: 18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="board-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="board-title"><Icon name="leaf" size={14} /> Trimplin Workspace · Projects</span>
        <span className="board-live"><span className="pulse" /> Live</span>
      </div>
      <div className="board-body">
        <aside className="board-side">
          {['Overview', 'My projects', 'Reviews', 'Deliveries', 'Messages'].map((s, i) => (
            <div key={s} className={`side-item ${i === 1 ? 'on' : ''}`}><span />{s}</div>
          ))}
          <div className="side-card">
            <small>Satisfaction</small>
            <strong>98%</strong>
            <div className="mini-bar"><span style={{ width: '98%' }} /></div>
          </div>
        </aside>
        <div className="board-cols">
          {cols.map((c, ci) => (
            <div className="board-col" key={c.name}>
              <div className="col-head"><span style={{ background: c.color }} />{c.name}<em>{c.cards.length}</em></div>
              {c.cards.map((k, ki) => (
                <motion.div
                  className="kcard"
                  key={k.t}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + ci * 0.15 + ki * 0.1 }}
                >
                  <span className="ktag">{k.tag}</span>
                  <p>{k.t}</p>
                  <div className="mini-bar"><span style={{ width: `${k.p}%`, background: c.color }} /></div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
