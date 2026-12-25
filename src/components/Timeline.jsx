import { getWeddingInstant } from '../utils/eventTime.js'
import { LockedCard, SectionHeading } from './EventAccess.jsx'
import './Timeline.css'

function DressCode({ dressCode, mc }) {
  if (!dressCode && !mc) return null

  return (
    <aside className="dress-code-card">
      {dressCode && (
        <>
          <h3>Dress code</h3>
          {dressCode.colours?.length > 0 && (
            <ul className="dress-swatches" aria-label="Suggested colours">
              {dressCode.colours.map((colour) => (
                <li key={colour.name}>
                  <span className="dress-swatch" style={{ backgroundColor: colour.value }} />
                  <span>{colour.name}</span>
                </li>
              ))}
            </ul>
          )}
          {dressCode.note && <p>{dressCode.note}</p>}
        </>
      )}
      {mc && <p className="event-mc">{mc.startsWith('MC:') ? mc : `MC: ${mc}`}</p>}
    </aside>
  )
}

export default function Timeline({ config, eventState, now }) {
  const { status, unlockAt, preview } = eventState
  const orderedEvents = [...config.programme].sort((a, b) => a.time.localeCompare(b.time))
  const currentIndex = orderedEvents.reduce(
    (current, event, index) =>
      getWeddingInstant(config, event.time).getTime() <= now.getTime() ? index : current,
    -1,
  )
  const nextIndex = currentIndex + 1
  const afterLastEvent =
    currentIndex === orderedEvents.length - 1 &&
    currentIndex >= 0 &&
    now.getTime() >= getWeddingInstant(config, orderedEvents[currentIndex].time).getTime()

  return (
    <section className="section-shell timeline-section">
      <SectionHeading title="Order of the day" banner={config.banner} preview={preview} />
      {status === 'locked' ? (
        <LockedCard unlockAt={unlockAt} now={now} />
      ) : (
        <>
          <div className="timeline-list">
            {orderedEvents.map((event, index) => {
              const isCurrent = index === currentIndex && !afterLastEvent
              return (
                <article
                  className={`timeline-item${isCurrent ? ' is-current' : ''}`}
                  key={`${event.time}-${event.title}`}
                >
                  <span className="timeline-dot" />
                  <time>{event.time}</time>
                  <div>
                    <h3>{event.title}</h3>
                    <p>{event.note}</p>
                    {isCurrent && <span className="event-label">Happening now</span>}
                    {index === nextIndex && !afterLastEvent && (
                      <span className="event-label">Up next</span>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
          {afterLastEvent && (
            <p className="event-thank-you">Thank you for celebrating with us</p>
          )}
          <DressCode dressCode={config.dressCode} mc={config.mc} />
        </>
      )}
    </section>
  )
}
