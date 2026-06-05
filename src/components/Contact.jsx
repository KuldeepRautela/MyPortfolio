import { useState } from 'react'
import { personal, resume } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeading from './SectionHeading'
import './Contact.css'

export default function Contact() {
  const formRef = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          index="07"
          label="Contact"
          title="Let's build something together"
          subtitle="Quick actions below, or send a message through the form"
        />

        <div className="contact__actions">
    
          <a
            href={`mailto:${personal.email}`}
            className="contact__action contact__action--primary"
          >
            <span className="contact__action-icon" aria-hidden="true">
              ✉
            </span>
            <span>
              <strong>Email Me</strong>
              <small>{personal.email}</small>
            </span>
          </a>

          <a
            href={`tel:+91${personal.phone}`}
            className="contact__action"
          >
            <span className="contact__action-icon" aria-hidden="true">
              📞
            </span>
            <span>
              <strong>Call Me</strong>
              <small>+91 {personal.phone}</small>
            </span>
          </a>

          {personal.github && (
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__action"
            >
              <span className="contact__action-icon" aria-hidden="true">
                🐙
              </span>
              <span>
                <strong>GitHub</strong>
                <small>View my projects</small>
              </span>
            </a>
          )}

          {personal.linkedin && (
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__action"
            >
              <span className="contact__action-icon" aria-hidden="true">
                💼
              </span>
              <span>
                <strong>LinkedIn</strong>
                <small>Connect with me</small>
              </span>
            </a>
          )}
        </div>

        <div ref={formRef} className="contact__layout reveal">
          <div className="contact__info">
            <p className="contact__text">
              Have a project in mind or want to discuss Android development?
              I typically respond within 24 hours.
            </p>

            <ul className="contact__details">
              <li>
                <span className="contact__label">Location</span>
                <span>{personal.location}</span>
              </li>
              <li>
                <span className="contact__label">Availability</span>
                <span>Open to freelance & full-time roles</span>
              </li>
            </ul>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <h3 className="contact__form-title">Send a message</h3>

            <div className="contact__field">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email">Your email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project or role..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Send via Email
            </button>

            <p className="contact__form-hint">
              Opens your email app with a pre-filled message
            </p>

            {submitted && (
              <p className="contact__success" role="status">
                Opening your email client…
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}