import { useEffect, useRef } from 'react'
import { journey } from '../data/content'
import JourneyChapter from './JourneyChapter'
import Marquee from './Marquee'
import SectionHeading from './SectionHeading'
import './Journey.css'

export default function Experience() {
  const chaptersRef = useRef(null)

  useEffect(() => {
    const el = chaptersRef.current
    if (!el) return

    const reveal = () => el.classList.add('revealed')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal()
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px 100px 0px' },
    )

    observer.observe(el)

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal()
    }

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section id="journey" className="section journey">
        <div className="container">
          <SectionHeading
            index="03"
            label="My Journey"
            title="How it all unfolded"
            subtitle="From crypto exchanges to 10M+ downloads — chapter by chapter"
          />

          <div ref={chaptersRef} className="journey__chapters journey__chapters--animate">
            {journey.map((chapter, index) => (
              <div key={chapter.chapter}>
                <JourneyChapter chapter={chapter} index={index} />
                {chapter.marquee && index < journey.length - 1 && (
                  <Marquee text={chapter.marquee} reverse={index % 2 === 1} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
