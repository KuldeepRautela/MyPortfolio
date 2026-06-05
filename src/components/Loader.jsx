import { useEffect, useState } from 'react'
import { personal } from '../data/content'
import './Loader.css'

export default function Loader({ onComplete }) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 1200)
    const done = setTimeout(() => onComplete?.(), 1600)
    return () => {
      clearTimeout(timer)
      clearTimeout(done)
    }
  }, [onComplete])

  return (
    <div className={`loader ${fadeOut ? 'loader--hide' : ''}`} role="status" aria-label="Loading portfolio">
      <div className="loader__inner">
        <span className="loader__logo">KSR</span>
        <p className="loader__text">{personal.firstName}</p>
        <div className="loader__bar">
          <span className="loader__bar-fill" />
        </div>
        <p className="loader__hint">Please hold</p>
      </div>
    </div>
  )
}
