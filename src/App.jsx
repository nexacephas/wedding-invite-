import { useEffect, useRef, useState } from 'react'
import { wedding } from './config.js'
import Envelope from './components/Envelope.jsx'
import Hero from './components/Hero.jsx'
import Invitation from './components/Invitation.jsx'
import Countdown from './components/Countdown.jsx'
import Gallery from './components/Gallery.jsx'
import Venues from './components/Venues.jsx'
import Timeline from './components/Timeline.jsx'
import RSVP from './components/RSVP.jsx'
import MusicButton from './components/MusicButton.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    document.title = `${wedding.couple.names.join(' & ')} — Wedding Invitation`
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
        <Timeline events={wedding.timeline} />
        <RSVP couple={wedding.couple} deadline={wedding.rsvp.deadline} />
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
