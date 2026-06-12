import { Link } from 'react-router-dom'
import './Logo.css'

export default function Logo({ to = '/', stacked = false, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`logo ${stacked ? 'logo--stacked' : ''}`}
      aria-label="XXIVk Barber & Beauty Studio — home"
    >
      <span className="logo__mark">
        <span className="logo__rom">XXIV</span>
        <span className="logo__k">k</span>
      </span>
      <span className="logo__sub">Barber &amp; Beauty Studio</span>
    </Link>
  )
}
