import { useRef, useState } from 'react'
import './RSVP.css'

export default function RSVP({ couple, deadline, rsvpEndpoint }) {
  const [name, setName] = useState('')
  const [attending, setAttending] = useState('')
  const [guests, setGuests] = useState('1')
  const [validationMessage, setValidationMessage] = useState('')
  const [requestError, setRequestError] = useState('')
  const [status, setStatus] = useState('idle')
  const requestInFlight = useRef(false)
  const isSending = status === 'sending'
  const isSubmitted = status === 'success'

  async function sendRsvp() {
    if (requestInFlight.current) return
    requestInFlight.current = true
    setStatus('sending')
    setRequestError('')

    try {
      if (rsvpEndpoint) {
        const response = await fetch(rsvpEndpoint, {
          method: 'POST',
          // Keep the JSON body a CORS-simple request for Google Apps Script.
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: JSON.stringify({
            name: name.trim(),
            attending,
            guests: attending === 'no' ? 0 : Number(guests),
            timestamp: new Date().toISOString(),
          }),
        })
        if (!response.ok) {
          throw new Error(`RSVP endpoint returned ${response.status}.`)
        }
      }

      setStatus('success')
    } catch {
      setRequestError('We couldn’t send your reply. Please check your connection and try again.')
      setStatus('error')
    } finally {
      requestInFlight.current = false
    }
  }

  function submitRsvp(event) {
    event?.preventDefault()
    setValidationMessage('')

    if (!name.trim()) {
      setValidationMessage('Please add your name so we know who is replying.')
      return
    }
    if (!attending) {
      setValidationMessage('Please let us know if you can join us.')
      return
    }

    void sendRsvp()
  }

  return (
    <section className="section-shell rsvp-section" id="rsvp">
      <p className="eyebrow">Kindly reply</p>
      <h2 className="section-title">Will you join us?</h2>
      <p className="rsvp-intro">Please reply by {deadline}.</p>
      {isSubmitted ? (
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
            disabled={isSending}
          />

          <fieldset disabled={isSending}>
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
            disabled={isSending || attending === 'no'}
          >
            <option value="0">0</option>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
          </select>

          {validationMessage && <p className="rsvp-error" role="alert">{validationMessage}</p>}
          {requestError && (
            <div className="rsvp-error-block" role="alert">
              <p className="rsvp-error">{requestError}</p>
              <button className="rsvp-retry" type="button" onClick={submitRsvp}>
                Try again
              </button>
            </div>
          )}
          <button className="rsvp-submit" type="submit" disabled={isSending} aria-busy={isSending}>
            {isSending ? 'Sending…' : 'Send your reply'}
          </button>
        </form>
      )}
    </section>
  )
}
