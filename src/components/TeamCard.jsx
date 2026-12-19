import { Reveal } from './ui.jsx'

const initials = (name) => name.replace(/^(Mr|Mrs|Ms|Dr)\.\s*/, '').split(' ').map((w) => w[0]).join('')

// Leadership card: the leader's photo inside the leaf-shaped gradient frame.
export default function TeamCard({ member, delay = 0 }) {
  return (
    <Reveal delay={delay} className="team-card">
      <div className={`leaf-avatar ${member.photo ? 'has-photo' : ''}`}>
        {member.photo
          ? <img src={member.photo} alt={member.name} loading="lazy" width="120" height="120" />
          : <span>{initials(member.name)}</span>}
      </div>
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </Reveal>
  )
}
