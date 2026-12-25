import './MusicButton.css'

export default function MusicButton({ isPlaying, onToggle }) {
  return (
    <button
      className={`music-button${isPlaying ? ' is-playing' : ''}`}
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
      aria-pressed={isPlaying}
    >
      <span className="music-icon" aria-hidden="true">{isPlaying ? 'Ⅱ' : '♪'}</span>
      <span>{isPlaying ? 'Pause' : 'Music'}</span>
    </button>
  )
}
