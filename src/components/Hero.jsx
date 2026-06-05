import { heroQuickLinks, personal } from '../data/content'
import ResumeDownload from './ResumeDownload'
import { scrollToSection } from '../utils/scrollToSection'
import './Hero.css'
import './ResumeDownload.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>

      <div className="hero__content container">
        {personal.available && (
          <p className="hero__availability animate-in" style={{ '--delay': '0.05s' }}>
            <span className="hero__availability-dot" aria-hidden="true" />
            {personal.availabilityText}
          </p>
        )}

        <p className="hero__greeting animate-in" style={{ '--delay': '0.1s' }}>
          {personal.title}
        </p>

        <h1 className="hero__title animate-in" style={{ '--delay': '0.2s' }}>
          <span className="hero__title-line">{personal.firstName}</span>
          <span className="hero__title-line hero__title-line--accent">
            {personal.lastName}
          </span>
        </h1>

        <p className="hero__tagline animate-in" style={{ '--delay': '0.35s' }}>
          {personal.tagline}
        </p>

        <div className="hero__actions animate-in" style={{ '--delay': '0.5s' }}>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => scrollToSection('journey')}
          >
            See My Journey
          </button>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => scrollToSection('contact')}
          >
            Let&apos;s Talk
          </button>
        </div>

        <div className="hero__quick animate-in" style={{ '--delay': '0.58s' }}>
          {heroQuickLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className="hero__quick-link"
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hero__stats animate-in" style={{ '--delay': '0.7s' }}>
          <button type="button" className="hero__stat" onClick={() => scrollToSection('journey')}>
            <span className="hero__stat-value">{personal.experienceYears}</span>
            <span className="hero__stat-label">Years</span>
          </button>
          <div className="hero__stat-divider" aria-hidden="true" />
          <button type="button" className="hero__stat" onClick={() => scrollToSection('projects')}>
            <span className="hero__stat-value">10M+</span>
            <span className="hero__stat-label">Downloads</span>
          </button>
          <div className="hero__stat-divider" aria-hidden="true" />
          <button type="button" className="hero__stat" onClick={() => scrollToSection('projects')}>
            <span className="hero__stat-value">5+</span>
            <span className="hero__stat-label">Apps Shipped</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down"
      >
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-line" />
      </button>
    </section>
  )
}
