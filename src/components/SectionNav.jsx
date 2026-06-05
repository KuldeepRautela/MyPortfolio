import { sectionNav } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { scrollToSection } from '../utils/scrollToSection'
import './SectionNav.css'

export default function SectionNav() {
  const ids = sectionNav.map((s) => s.id)
  const activeId = useActiveSection(ids)

  return (
    <nav className="section-nav" aria-label="Page sections">
      <ul className="section-nav__list">
        {sectionNav.map((section) => (
          <li key={section.id}>
            <button
              type="button"
              className={`section-nav__dot ${activeId === section.id ? 'section-nav__dot--active' : ''}`}
              onClick={() => scrollToSection(section.id)}
              aria-label={`Go to ${section.label}`}
              aria-current={activeId === section.id ? 'true' : undefined}
            >
              <span className="section-nav__indicator" />
              <span className="section-nav__tooltip">{section.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
