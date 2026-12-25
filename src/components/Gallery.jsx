import { useEffect, useState } from 'react'
import './Gallery.css'

export default function Gallery({ images, couple }) {
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    if (!selectedImage) return undefined
    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelectedImage(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedImage])

  return (
    <section className="section-shell gallery-section">
      <p className="eyebrow">Little things, big love</p>
      <h2 className="section-title">Our moments</h2>
      <p className="gallery-note">A few frames from our story. Swipe to wander.</p>
      <div className="gallery-track">
        {images.map((image, index) => (
          <button
            className="gallery-frame"
            key={image}
            onClick={() => setSelectedImage(image)}
            aria-label={`View moment ${index + 1} full screen`}
          >
            <img src={image} alt={`A moment from ${couple.names.join(' and ')}'s story, ${index + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen photo"
          onClick={() => setSelectedImage(null)}
        >
          <button className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Close photo">×</button>
          <img src={selectedImage} alt={`A moment from ${couple.names.join(' and ')}'s story`} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </section>
  )
}
