import './Marquee.css'

export default function Marquee({ text, reverse = false }) {
  const content = `${text} ${text}`

  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} aria-hidden="true">
      <div className="marquee__track">
        <span className="marquee__text">{content}</span>
        <span className="marquee__text">{content}</span>
      </div>
    </div>
  )
}
