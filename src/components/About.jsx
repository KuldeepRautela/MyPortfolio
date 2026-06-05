import { about } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ResumeDownload from './ResumeDownload'
import { scrollToSection } from '../utils/scrollToSection'
import SectionHeading from './SectionHeading'
import './About.css'
import './ResumeDownload.css'

export default function About() {
  const contentRef = useScrollReveal()

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index="01"
          label="Chapter 1"
          title="A little about me"
          subtitle={about.intro}
        />

        <div ref={contentRef} className="about__grid reveal">
          <div className="about__card about__card--visual">
            <div className="about__avatar">
              <span className="about__avatar-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" />
                  <path d="M9 6h6M9 9h6" strokeLinecap="round" />
                </svg>
              </span>
            </div>
            <ul className="about__highlights">
              {about.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn--primary btn--full about__cta"
              onClick={() => scrollToSection('journey')}
            >
              See the journey →
            </button>
            {/* <ResumeDownload className="btn btn--outline btn--full about__resume" /> */}
          </div>

          <div className="about__text">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
