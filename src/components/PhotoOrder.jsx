import { getConfiguredInstant } from '../utils/eventTime.js'
import { LockedCard, SectionHeading } from './EventAccess.jsx'
import './PhotoOrder.css'

export default function PhotoOrder({ config, eventState, now }) {
  const { status, unlockAt, preview } = eventState
  const groups = [...config.photoOrder].sort((a, b) => a.order - b.order)
  const firstGroup = groups[0]
  const sessionStarted =
    !config.photoSessionStart ||
    now.getTime() >= getConfiguredInstant(config.photoSessionStart, config).getTime()
  const activeGroup = config.currentPhotoGroup
    ? groups.find(
        (group) =>
          group.group === config.currentPhotoGroup ||
          String(group.order) === String(config.currentPhotoGroup),
      )
    : sessionStarted
      ? firstGroup
      : null

  return (
    <section className="section-shell photo-order-section">
      <SectionHeading title="Photo order" banner={config.banner} preview={preview} />
      {status === 'locked' ? (
        <LockedCard unlockAt={unlockAt} now={now} />
      ) : (
        <ol className="photo-order-list">
          {groups.map((group) => (
            <li
              className={`photo-order-card${group === activeGroup ? ' is-current' : ''}`}
              key={group.order}
            >
              <span className="photo-order-number">{group.order}</span>
              <div>
                <h3>{group.group}</h3>
                {group.note && <p>{group.note}</p>}
                {group === activeGroup && <span className="event-label">Now</span>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
