import { useState } from 'react'
import './RSVP.css'

export default function RSVP({ couple, deadline }) {
  const [name, setName] = useState('')
  const [attending, setAttending] = useState('')
  const [guests, setGuests] = useState('1')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function submitRsvp(event) {
    event.preventDefault()
    setMessage('')

    if (!name.trim()) {
      setMessage('Please add your name so we know who is replying.')
      return
    }
    if (!attending) {
      setMessage('Please let us know if you can join us.')
      return
    }

    setSubmitted(true)
  }

  return (
    <section className="section-shell rsvp-section" id="rsvp">
      <p className="eyebrow">Kindly reply</p>
      <h2 className="section-title">Will you join us?</h2>
      <p className="rsvp-intro">Please reply by {deadline}.</p>
      {submitted ? (
        <div className="rsvp-thanks" role="status">
          <span>✦</span>
          <h3>Thank you, {name.trim()}.</h3>
          <p>We can’t wait to celebrate with you. With love, {couple.names.join(' & ')}.</p>
        </div>
      ) : (
        <form className="rsvp-form" onSubmit={submitRsvp} noValidate>
          <label htmlFor="guest-name">Your name</label>
          <input
            id="guest-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Name"
          />

          <fieldset>
            <legend>Will you be attending?</legend>
            <div className="rsvp-options">
              <label>
                <input type="radio" name="attending" value="yes" checked={attending === 'yes'} onChange={(event) => setAttending(event.target.value)} />
                <span>Joyfully accepts</span>
              </label>
              <label>
                <input type="radio" name="attending" value="no" checked={attending === 'no'} onChange={(event) => setAttending(event.target.value)} />
                <span>Regretfully declines</span>
              </label>
            </div>
          </fieldset>

          <label htmlFor="guest-count">Number of guests (including you)</label>
          <select
            id="guest-count"
            name="guests"
            value={attending === 'no' ? '0' : guests}
            onChange={(event) => setGuests(event.target.value)}
            disabled={attending === 'no'}
          >
            <option value="0">0</option>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
          </select>

          {message && <p className="rsvp-error" role="alert">{message}</p>}
          <button className="rsvp-submit" type="submit">Send your reply</button>
        </form>
      )}
    </section>
  )
}
