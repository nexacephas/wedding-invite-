import { useEffect, useRef, useState } from 'react'
import { wedding } from './config.js'
import { getEventTimeState } from './utils/eventTime.js'
import Envelope from './components/Envelope.jsx'
import Hero from './components/Hero.jsx'
import Invitation from './components/Invitation.jsx'
import Countdown from './components/Countdown.jsx'
import Gallery from './components/Gallery.jsx'
import Venues from './components/Venues.jsx'
import Timeline from './components/Timeline.jsx'
import PhotoOrder from './components/PhotoOrder.jsx'
import Gifts from './components/Gifts.jsx'
import RSVP from './components/RSVP.jsx'
import MusicButton from './components/MusicButton.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const audioRef = useRef(null)
  const preview = new URLSearchParams(window.location.search).get('preview') === '1'
  const eventState = getEventTimeState(wedding, now, preview)

  useEffect(() => {
    document.title = `${wedding.couple.names.join(' & ')} — Wedding Invitation`
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  function startExperience() {
    const playback = audioRef.current?.play()
    if (playback) {
      playback.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  async function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  return (
    <>
      {!opened && (
        <Envelope
          initials={wedding.couple.initials}
          onBegin={startExperience}
          onOpened={() => setOpened(true)}
        />
      )}
      <main className="invitation-page">
        <Hero couple={wedding.couple} images={wedding.images.hero} city={wedding.date.city} />
        <Invitation wedding={wedding} />
        <Countdown date={wedding.date} />
        <Gallery images={wedding.images.gallery} couple={wedding.couple} />
        <Venues venues={wedding.venues} />
        {eventState.status === 'expired' ? (
          <section className="section-shell event-expired">
            <p>Thank you for celebrating with us. We are so grateful you were part of our day.</p>
          </section>
        ) : (
          <>
            <Timeline config={wedding} eventState={eventState} now={now} />
            <PhotoOrder config={wedding} eventState={eventState} now={now} />
          </>
        )}
        {wedding.showGifts && (
          <Gifts gifts={wedding.gifts} giftRegistryUrl={wedding.giftRegistryUrl} />
        )}
        <RSVP
          couple={wedding.couple}
          deadline={wedding.rsvp.deadline}
          rsvpEndpoint={wedding.rsvpEndpoint}
        />
        <footer className="page-footer">
          <span>With love,</span>
          <strong>{wedding.couple.names.join(' & ')}</strong>
        </footer>
      </main>
      <audio ref={audioRef} src={wedding.musicPath} loop preload="none" />
      {opened && <MusicButton isPlaying={isPlaying} onToggle={toggleMusic} />}
    </>
  )
}
