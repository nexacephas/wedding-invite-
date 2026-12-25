import { useEffect, useState } from 'react'
import './Envelope.css'

export default function Envelope({ initials, onBegin, onOpened }) {
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  function openInvitation() {
    if (opening) return
    onBegin()
    setOpening(true)
    window.setTimeout(onOpened, 1250)
  }

  return (
    <div className={`envelope-screen${opening ? ' is-opening' : ''}`}>
      <div className="envelope-intro">
        <button className="envelope" onClick={openInvitation} aria-label="Open wedding invitation">
          <span className="envelope-back" />
          <span className="envelope-paper" aria-hidden="true" />
          <span className="envelope-flap" />
          <span className="wax-seal">{initials}</span>
        </button>
      </div>
    </div>
  )
}
