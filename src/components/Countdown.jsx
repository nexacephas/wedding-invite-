import { useEffect, useState } from 'react'
import './Countdown.css'

function getTimeLeft(target) {
  const distance = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000),
  }
}

export default function Countdown({ date }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(date.iso))

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft(date.iso)), 1000)
    return () => window.clearInterval(timer)
  }, [date.iso])

  return (
    <section className="section-shell countdown-section">
      <p className="eyebrow">The day is getting closer</p>
      <h2 className="section-title">Counting the moments</h2>
      <div className="countdown-grid" aria-label="Countdown to the wedding">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div className="countdown-unit" key={unit}>
            <strong>{String(value).padStart(2, '0')}</strong>
            <span>{unit}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
