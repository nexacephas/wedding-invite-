import './Invitation.css'

export default function Invitation({ wedding }) {
  return (
    <section className="section-shell invitation-section" id="invitation">
      <p className="eyebrow">Please join us</p>
      <h2 className="section-title">A day to remember</h2>
      <div className="ornament" aria-hidden="true">✦</div>
      <p className="invitation-copy">{wedding.families.invitation}</p>
      <div className="family-lines">
        <p>{wedding.families.first}</p>
        <span>and</span>
        <p>{wedding.families.second}</p>
      </div>
      <p className="invitation-date">{wedding.date.display}</p>
      <p className="invitation-city">{wedding.date.city}</p>
    </section>
  )
}
