import { Link } from 'react-router-dom'

// Trimplin "T" brand mark (transparent cut-out of the main logo; original at /logo-full.jpg).
export function LogoMark({ size = 40 }) {
  return <img src="/logo-mark.png" width={size} height={size} alt="" className="logo-mark" />
}

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Trimplin home">
      <LogoMark />
      <span className="logo-text">Trimplin</span>
    </Link>
  )
}
