import './EventAccess.css'

export function formatCountdown(milliseconds) {
  const totalMinutes = Math.ceil(Math.max(0, milliseconds) / 60000)
  const days = Math.floor(totalMinutes / 1440)
  const hours = Math.floor((totalMinutes % 1440) / 60)
  const minutes = totalMinutes % 60

  return [days && `${days}d`, hours && `${hours}h`, `${minutes}m`]
    .filter(Boolean)
    .join(' ')
}

export function LockedCard({ unlockAt, now }) {
  return (
    <div className="event-locked-card" role="status">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="event-lock-icon">
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
      <h3>Opens on the wedding day</h3>
      <p>Opening in {formatCountdown(unlockAt.getTime() - now.getTime())}</p>
    </div>
  )
}

export function SectionHeading({ title, banner, preview }) {
  return (
    <>
      {banner && <p className="event-banner">{banner}</p>}
      {preview && <span className="preview-badge">Preview mode</span>}
      <p className="eyebrow">The celebration</p>
      <h2 className="section-title">{title}</h2>
      <div className="ornament" aria-hidden="true">✦</div>
    </>
  )
}
