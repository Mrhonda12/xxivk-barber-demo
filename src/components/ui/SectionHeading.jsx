import './SectionHeading.css'

export default function SectionHeading({
  eyebrow,
  title,
  titleGold,
  subtitle,
  align = 'center',
}) {
  return (
    <div className={`sec-head sec-head--${align}`}>
      {eyebrow && (
        <span className={`eyebrow ${align === 'center' ? 'eyebrow--center' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2 className="sec-head__title">
        {title} {titleGold && <span className="gold-text">{titleGold}</span>}
      </h2>
      {subtitle && <p className="sec-head__sub lead">{subtitle}</p>}
    </div>
  )
}
