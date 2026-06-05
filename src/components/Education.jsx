import { education } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeading from './SectionHeading'
import './Education.css'

export default function Education() {
  const gridRef = useScrollReveal()

  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeading
          index="05"
          label="Education"
          title="Academic background"
          subtitle="Foundation in computer applications and digital technology"
        />

        <div ref={gridRef} className="education__grid reveal">
          {education.map((item, index) => (
            <article
              key={`${item.degree}-${item.period}`}
              className="education__card"
              style={{ '--i': index }}
            >
              <span className="education__period">{item.period}</span>
              <h3 className="education__degree">{item.degree}</h3>
              <p className="education__institution">{item.institution}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
