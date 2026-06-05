import { useScrollReveal } from '../hooks/useScrollReveal'
import './SectionHeading.css'

export default function SectionHeading({ label, title, subtitle, index }) {
  const ref = useScrollReveal()

  return (
    <div ref={ref} className="section-heading reveal">
      <div className="section-heading__row">
        {index != null && (
          <span className="section-heading__index" aria-hidden="true">
            {index}
          </span>
        )}
        <div className="section-heading__content">
          {label && <span className="section-heading__label">{label}</span>}
          <h2 className="section-heading__title">{title}</h2>
          {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}
