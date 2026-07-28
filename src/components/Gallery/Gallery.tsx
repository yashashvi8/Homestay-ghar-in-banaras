import { useState, useEffect, useRef } from 'react'
import gallery1 from '../../assets/images/Sunrise-Balcony.png'
import gallery2 from '../../assets/images/Full-Bedroom-Closed-window.png'
import gallery3 from '../../assets/images/Full-Ghat-View.jpeg'
import gallery4 from '../../assets/images/Balcony2.jpg'
import gallery5 from '../../assets/images/Working-space.jpg'
import gallery6 from '../../assets/images/BalconyEvening.jpeg'
import '../../styles/Gallery.css'

const images = [
  { src: gallery1, alt: 'Sunrise view from the balcony' },
  { src: gallery2, alt: 'The room at Ghar In Banaras' },
  { src: gallery3, alt: 'Ganga ghats near the homestay' },
  { src: gallery4, alt: 'Morning chai on the balcony' },
  { src: gallery5, alt: 'Working space in the room' },
  { src: gallery6, alt: 'Evening view of Banaras' },
]

function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const openLightbox = (index: number) => setActiveIndex(index) //For opening the image by clicking
  const closeLightbox = () => setActiveIndex(null)           // for closing the image

  const showNext = () => {
    if (activeIndex === null) return
    setActiveIndex((activeIndex + 1) % images.length)
  }

  const showPrev = () => {
    if (activeIndex === null) return
    setActiveIndex((activeIndex - 1 + images.length) % images.length)
  }

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') showNext()
      if (e.key === 'ArrowLeft') showPrev()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex])

  // scrolls the carousel track left/right by one card width
  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return
    const scrollAmount = trackRef.current.clientWidth * 0.7
    trackRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section className="gallery" id="gallery">

      <div className="gallery-tagline">
        <span className="gallery-label">✦ Gallery ✦</span>
        <h2 className="gallery-heading">
          A glimpse of <em>the Stay.</em>
        </h2>
      </div>

      <div className="gallery-carousel">

        <button
          className="carousel-nav carousel-nav-left"
          onClick={() => scrollTrack('left')}
          aria-label="Scroll left"
        >
          ‹
        </button>

        <div className="gallery-track" ref={trackRef}>
          {images.map((image, index) => (
            <button
              key={image.src}
              className="gallery-item"
              onClick={() => openLightbox(index)}
              aria-label={`Open image: ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} className="gallery-thumb" />
            </button>
          ))}
        </div>

        <button
          className="carousel-nav carousel-nav-right"
          onClick={() => scrollTrack('right')}
          aria-label="Scroll right"
        >
          ›
        </button>

      </div>

      {activeIndex !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>

          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
            ✕
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(e) => { e.stopPropagation(); showPrev() }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(e) => { e.stopPropagation(); showNext() }}
            aria-label="Next image"
          >
            ›
          </button>

        </div>
      )}

    </section>
  )
}

export default Gallery 