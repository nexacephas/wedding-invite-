import './Timeline.css'

export default function Timeline({ events }) {
  return (
    <section className="section-shell timeline-section">
      <p className="eyebrow">The day, at a glance</p>
      <h2 className="section-title">Our wedding day</h2>
      <div className="timeline-list">
        {events.map((event) => (
          <article className="timeline-item" key={event.time}>
            <span className="timeline-dot" />
            <time>{event.time}</time>
            <div>
              <h3>{event.title}</h3>
              <p>{event.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
