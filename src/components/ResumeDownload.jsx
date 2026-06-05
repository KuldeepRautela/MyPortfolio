import { resume } from '../data/content'

function DownloadIcon() {
  return (
    <svg
      className="resume-download__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 3v12M7 10l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 21h14" strokeLinecap="round" />
    </svg>
  )
}

export default function ResumeDownload({ className = 'btn btn--outline', showIcon = true, children }) {
  return (
    <a
      href={resume.path}
      download={resume.fileName}
      className={`resume-download ${className}`.trim()}
      title={resume.label}
    >
      {showIcon && <DownloadIcon />}
      <span>{children ?? resume.label}</span>
    </a>
  )
}
