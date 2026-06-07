// Step 1 — Imports
import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import sunriseImg from '../../assets/images/Sunrise-Balcony.jpeg'
import './Hero.css'

// Step 2 — Define the component
function Hero() {

  // useRef now has explicit types — each ref knows exactly what element it holds
  // HTMLDivElement = a <div> element
  // HTMLHeadingElement = an <h1>, <h2> etc element
  // HTMLParagraphElement = a <p> element
  const headingRef  = useRef<HTMLHeadingElement>(null)
  const subRef      = useRef<HTMLParagraphElement>(null)
  const badgeRef    = useRef<HTMLDivElement>(null)
  const ctaRef      = useRef<HTMLDivElement>(null)

  useEffect(() => {

    // Null guards — check every ref before using it
    // If any ref is null, we exit early and nothing breaks
    if (!badgeRef.current)   return
    if (!headingRef.current) return
    if (!subRef.current)     return

    animate(badgeRef.current, {
      opacity:  [0, 1],
      scale:    [0.8, 1],
      duration: 800,
      easing:   'easeOutBack',
    })

    animate(headingRef.current, {
      opacity:    [0, 1],
      translateY: [60, 0],
      duration:   1000,
      delay:      300,
      easing:     'easeOutExpo',
    })

    animate(subRef.current, {
      opacity:    [0, 1],
      translateY: [30, 0],
      duration:   800,
      delay:      600,
      easing:     'easeOutExpo',
    })

    // This one uses a CSS class selector string — no ref needed
    // TypeScript is fine with strings, only refs need null guards
    animate('.hero-cta-btn', {
      opacity:    [0, 1],
      translateY: [20, 0],
      duration:   600,
      delay:      stagger(150, { start: 900 }),
      easing:     'easeOutQuad',
    })

  }, [])

  // Step 3 — JSX
  return (
    <section className="hero" id="home">

      <div className="hero-bg">
        <img
          src={sunriseImg}
          alt="Sunrise view from Ghar In Banaras balcony over the Ganga"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">

        <div ref={badgeRef} className="hero-badge">
          <span>✦</span>
          <span className="badge-text">On the banks of the Ganga</span>
          <span>✦</span>
        </div>

        <h1 ref={headingRef} className="hero-heading">
          Wake Up to the
          <span className="hero-heading-highlight"> Ganga.</span>
          <br />
          <em>Sleep in Art.</em>
        </h1>

        <p ref={subRef} className="hero-sub">
          A handcrafted room with a private balcony overlooking the Ganga river.
          <br />
          Banaras, in all its magic — right outside your window.
        </p>

        <div ref={ctaRef} className="hero-cta">
          <a href="#booking" className="hero-cta-btn hero-cta-primary">
            Book Your Stay
          </a>
          <a href="#rooms" className="hero-cta-btn hero-cta-secondary">
            Explore the Space
          </a>
        </div>

      </div>

      <div className="hero-scroll-indicator">
        <span className="scroll-text">Scroll to explore</span>
        <div className="scroll-line" />
      </div>

    </section>
  )
}

// Step 4 — Export
export default Hero