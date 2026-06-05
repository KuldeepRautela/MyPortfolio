import { useEffect, useState } from 'react'
import { navLinks, personal } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import ResumeDownload from './ResumeDownload'
import { scrollToSection } from '../utils/scrollToSection'
import './Navbar.css'
import './ResumeDownload.css'

const sectionIds = ['hero', ...navLinks.map((l) => l.id)]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (id) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  const initials = personal.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner container" aria-label="Main navigation">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('hero')
          }}
        >
          <span className="navbar__logo">{initials}</span>
          <span className="navbar__name">KSR</span>
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                className={`navbar__link ${activeId === link.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleNavClick(link.id)}
                aria-current={activeId === link.id ? 'true' : undefined}
              >
                {link.label}
              </button>
            </li>
          ))}
          {/* <li className="navbar__mobile-resume">
            <ResumeDownload className="btn btn--outline btn--full" />
          </li> */}
        </ul>

        <div className="navbar__actions">
          <ResumeDownload className="btn btn--outline btn--sm navbar__resume" />
          <button
            type="button"
            className="btn btn--primary btn--sm navbar__cta"
            onClick={() => handleNavClick('contact')}
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <button
          type="button"
          className="navbar__backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  )
}
