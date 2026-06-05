import { useState } from 'react'
import './Journey.css'

export default function JourneyChapter({ chapter, index }) {
  const [showAll, setShowAll] = useState(false)
  const achievements = showAll
    ? chapter.achievements
    : chapter.achievements?.slice(0, 1)

  return (
    <article
      id={`chapter-${chapter.chapter}`}
      className={`chapter ${chapter.isCurrent ? 'chapter--current' : ''}`}
      style={{ '--i': index }}
    >
      <div className="chapter__header">
        <div className="chapter__meta">
          <span className="chapter__year">{chapter.year}</span>
          <span className="chapter__num">Chapter {chapter.chapter}</span>
        </div>
        <h3 className="chapter__title">{chapter.chapterTitle}</h3>
        <p className="chapter__story">{chapter.story}</p>
      </div>

      <div className="chapter__role-card">
        <div className="chapter__role-top">
          <div>
            <p className="chapter__role-name">{chapter.role}</p>
            <p className="chapter__company">{chapter.company}</p>
            <p className="chapter__project">{chapter.project}</p>
            <p className="chapter__period">
              {chapter.period}
              {chapter.location && ` · ${chapter.location}`}
            </p>
          </div>
          {chapter.appLink && (
            <a
              href={chapter.appLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm"
            >
              Play Store
            </a>
          )}
        </div>
        <p className="chapter__summary">{chapter.highlights[0]}</p>
      </div>

      {achievements?.length > 0 && (
        <div className="chapter__achievements">
          {achievements.map((item) => (
            <div key={item.title} className="achievement">
              <h4 className="achievement__title">{item.title}</h4>
              <div className="achievement__block">
                <span className="achievement__label">Problem</span>
                <p>{item.problem}</p>
              </div>
              <div className="achievement__block">
                <span className="achievement__label">Solution</span>
                <p>{item.solution}</p>
              </div>
              <div className="achievement__tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="achievement__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {chapter.achievements?.length > 1 && (
        <button
          type="button"
          className="chapter__more"
          onClick={() => setShowAll((s) => !s)}
          aria-expanded={showAll}
        >
          {showAll
            ? 'Show fewer highlights'
            : `Show ${chapter.achievements.length - 1} more highlight${chapter.achievements.length > 2 ? 's' : ''}`}
        </button>
      )}

      <div className="chapter__learned">
        <h4 className="chapter__learned-title">What I Learned</h4>
        <p>{chapter.learned}</p>
        <div className="chapter__tech">
          {chapter.tech.map((t) => (
            <span key={t} className="chapter__tech-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
