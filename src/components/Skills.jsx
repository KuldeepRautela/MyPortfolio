import { useState } from 'react'
import { skillCategories } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeading from './SectionHeading'
import './Skills.css'

export default function Skills() {
  const gridRef = useScrollReveal()
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', ...skillCategories.map((c) => c.title)]
  const visibleCategories =
    activeFilter === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.title === activeFilter)

  const handleFilter = (filter) => {
    setActiveFilter(filter)
    const grid = gridRef.current
    if (grid) {
      grid.classList.add('revealed', 'skills__categories--visible')
    }
  }

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          index="02"
          label="The Arsenal"
          title="Skills & technologies"
          subtitle="The arsenal — filter by category to explore my toolkit"
        />

        <div className="skills__filters" role="tablist" aria-label="Skill categories">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`skills__filter ${activeFilter === filter ? 'skills__filter--active' : ''}`}
              onClick={() => handleFilter(filter)}
            >
              {filter === 'All' ? 'All Skills' : filter}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="skills__categories reveal">
          {visibleCategories.map((category, index) => (
            <div
              key={category.title}
              className="skills__category"
              style={{ '--i': index }}
            >
              <h3 className="skills__category-title">{category.title}</h3>
              <div className="skills__tags">
                {category.items.map((item) => (
                  <span key={item} className="skills__tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
