import './Venues.css'

export default function Venues({ venues }) {
  return (
    <section className="section-shell venues-section">
      <p className="eyebrow">We saved you a seat</p>
      <h2 className="section-title">The celebration</h2>
      <div className="venue-cards">
        {venues.map((venue) => (
          <article className="venue-card" key={venue.type}>
            <span className="venue-time">{venue.time}</span>
            <h3>{venue.type}</h3>
            <p className="venue-name">{venue.name}</p>
            <p className="venue-address">{venue.address}</p>
            <a
              className="directions-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`}
              target="_blank"
              rel="noreferrer"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
