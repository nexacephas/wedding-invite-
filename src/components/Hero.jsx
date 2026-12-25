import { useEffect, useState } from 'react'
import './Hero.css'

export default function Hero({ couple, images, city }) {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    if (images.length < 2) return undefined

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [images.length])

  return (
    <section className="hero-section" aria-label="Wedding announcement">
      {images.map((image, index) => (
        <img
          key={image}
          className={`hero-image${activeImage === index ? ' is-active' : ''}`}
          src={image}
          alt=""
          fetchPriority={index === 0 ? 'high' : 'auto'}
        />
      ))}
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="hero-kicker">Together with their families</p>
        <h1>
          {couple.names[0]}
          <span>&amp;</span>
          {couple.names[1]}
        </h1>
        <div className="hero-rule"><span>✦</span></div>
        <p className="hero-city">{city}</p>
      </div>
      <a className="swipe-hint" href="#invitation">
        <span>Swipe up</span>
        <i aria-hidden="true">⌄</i>
      </a>
    </section>
  )
}
