import { useState } from 'react'
import { faq } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeading from './SectionHeading'
import './Faq.css'

export default function Faq() {
  const ref = useScrollReveal()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <SectionHeading
          index="06"
          label="FAQ"
          title="What I've learned along the way"
          subtitle="Common questions — tap to expand"
        />

        <div ref={ref} className="faq__list reveal">
          {faq.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={item.question}
                className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq__icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className="faq__answer" hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
