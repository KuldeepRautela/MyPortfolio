import { journeyMilestones, navLinks, personal, resume } from '../data/content'
import { scrollToSection } from '../utils/scrollToSection'
import Marquee from './Marquee'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <Marquee
        text="Thanks for visiting • Let's connect • Android Developer • Thanks for visiting •"
        reverse
      />

      <div className="footer__cta-band">
        <div className="container footer__cta-inner">
          <h2 className="footer__cta-title">Ready for the next chapter?</h2>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => scrollToSection('contact')}
          >
            Start a Conversation
          </button>
        </div>
      </div>

      <div className="container">
        <nav className="footer__journey" aria-label="Career timeline">
          {journeyMilestones.map((m) => (
            <button
              key={m.year}
              type="button"
              className="footer__milestone"
              onClick={() => scrollToSection(m.id)}
            >
              <span className="footer__milestone-year">{m.year}</span>
              <span className="footer__milestone-title">{m.title}</span>
            </button>
          ))}
        </nav>

        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__name">{personal.name}</p>
            <p className="footer__role">
              {personal.title} · {personal.experienceYears} years
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <p className="footer__nav-title">Navigate</p>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button type="button" onClick={() => scrollToSection(link.id)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact">
            <p className="footer__nav-title">Contact</p>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <a href={`tel:+91${personal.phone}`}>+91 {personal.phone}</a>
            <a href={resume.path} download={resume.fileName} className="footer__resume">
              {resume.label}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            Made with care · © {year} {personal.name}
          </p>
          <button type="button" className="footer__top" onClick={() => scrollToSection('hero')}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
