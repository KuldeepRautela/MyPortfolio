import { projects } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeading from './SectionHeading'
import './Projects.css'

const defaultIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" />
    <path d="M9 6h6M9 9h6" strokeLinecap="round" />
  </svg>
)

export default function Projects() {
  const gridRef = useScrollReveal()

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          index="04"
          label="The Creations"
          title="Apps I've shipped"
          subtitle="Some started as features. Others became products used by millions."
        />

        <div ref={gridRef} className="projects__grid reveal">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card"
              style={{ '--i': index }}
            >
              <div className="project-card__top">
                <span className="project-card__category">{project.category}</span>
                {project.badge && (
                  <span className="project-card__badge">{project.badge}</span>
                )}
              </div>
              <div className="project-card__icon">{defaultIcon}</div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>

              <ul className="project-card__highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span key={t} className="project-card__tag">
                    {t}
                  </span>
                ))}
              </div>

              {project.playStore && (
                <a
                  href={project.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm project-card__cta"
                >
                  View on Play Store
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
