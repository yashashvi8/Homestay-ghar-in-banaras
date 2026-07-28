// About.tsx
// The "Our Story" section
// Tells three layered stories: Banaras, the host, the philosophy

import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

// The one image used in this section — sunrise from the balcony
import sunriseImg from '../../assets/images/Sunrise-Balcony.png'
import ownerImg from '../../assets/images/Owner.jpg'

import '../../styles/About.css'

function About() {

  // We animate three things separately:
  // 1. The section tag line at the top
  // 2. The left column (text)
  // 3. The right column (image + quote)
  const taglineRef  = useRef<HTMLDivElement>(null)
  const leftRef     = useRef<HTMLDivElement>(null)
  const rightRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {

    // IntersectionObserver watches when an element enters the viewport
    // Instead of animating on page load, we animate when user SCROLLS to this section
    // This feels much more natural — content comes alive as you discover it
    const observer = new IntersectionObserver(
      // This callback runs when the observed element enters or leaves the screen
      (entries) => {
        entries.forEach((entry) => {

          // entry.isIntersecting = true means the element is now visible on screen
          if (entry.isIntersecting) {

            // Animate the tagline first
            if (taglineRef.current) {
              animate(taglineRef.current, {
                opacity:    [0, 1],
                translateY: [30, 0],
                duration:   700,
                easing:     'easeOutExpo',
              })
            }

            // Left column slides in from the left
            if (leftRef.current) {
              animate(leftRef.current, {
                opacity:    [0, 1],
                translateX: [-40, 0],  // comes from 40px to the left
                duration:   900,
                delay:      200,       // waits for tagline to start first
                easing:     'easeOutExpo',
              })
            }

            // Right column slides in from the right
            if (rightRef.current) {
              animate(rightRef.current, {
                opacity:    [0, 1],
                translateX: [40, 0],   // comes from 40px to the right
                duration:   900,
                delay:      400,       // waits a bit more — cascade feel
                easing:     'easeOutExpo',
              })
            }

            // Once animated in, stop observing — we don't want it to re-animate
            // every time the user scrolls past
            observer.disconnect()
          }
        })
      },
      // threshold: 0.2 means "trigger when 20% of the element is visible"
      // So animation starts just as the section comes into view — not too early
      { threshold: 0.2 }
    )

    // Tell the observer to watch our section
    // We watch taglineRef as the trigger — it's at the top of the section
    if (taglineRef.current) {
      observer.observe(taglineRef.current)
    }

    // Cleanup function — runs when component unmounts
    // Always disconnect observers when you're done — prevents memory leaks
    return () => observer.disconnect()

  }, [])

  return (
    // id="about" matches the navbar's href="#about"
    <section className="about" id="about">

      {/* Top label — small text that names the section */}
      {/* This sits above everything, centered */}
      <div ref={taglineRef} className="about-tagline">
        <span className="about-label">✦ Our Story ✦</span>
        <h2 className="about-heading">
          A home on the Ganga.<br />
          <em>Built from a life lived here.</em>
        </h2>
      </div>

      {/* Two column layout below the heading */}
      {/* Left = text, Right = image + pull quote */}
      <div className="about-body">

        {/* LEFT COLUMN — the story in words */}
        <div ref={leftRef} className="about-left">

          {/* Story block 1 — Banaras */}
          <div className="about-story-block">
            <span className="about-story-number">01</span>
            <div className="about-story-text">
              <h3>The oldest living city on earth</h3>
              <p>
                Banaras doesn't just have history — it <em>is</em> history.
                Every ghat, every lane, every temple holds thousands of years
                of stories. The Ganga here isn't just a river. She is time itself,
                flowing past, unhurried and eternal.
              </p>
            </div>
          </div>

          {/* Story block 2 — The host */}
          <div className="about-story-block">
            <span className="about-story-number">02</span>
            <div className="about-story-text">
              <h3>Born by the river</h3>
              <p>
                I have lived my entire life with this view. The sunrise over the Ganga
                is not something I discovered — it is something I grew up with,
                something in my bones. When I decided to open the top floor of my home
                to travellers, it wasn't a business decision. It was an invitation.
                Come see what I have always seen.
              </p>
            </div>
          </div>

          {/* Story block 3 — Philosophy */}
          <div className="about-story-block">
            <span className="about-story-number">03</span>
            <div className="about-story-text">
              <h3>A traveller who knows what you need</h3>
              <p>
                I have travelled far and wide. I know the difference between a stay
                that is merely comfortable and one that stays with you for years.
                Every detail at Ghar In Banaras — the light, the quiet, the view,
                the morning chai — is something I wished for in my own travels
                and finally built here.
              </p>
            </div>
          </div>

          {/* Host signature — personal touch */}
          {/* PLACEHOLDER: replace [Your Name] and owner.jpeg when ready */}
          <div className="about-signature">
            <div className="about-signature-photo">
              {/* Replace src with your actual photo import when ready */}
              {/* e.g. import ownerImg from '../../assets/images/owner.jpeg' */}
              <img src={ownerImg} alt="Yashasvi Chaturvedi" />
            </div>
            <div className="about-signature-text">
              {/* Kalam font is our handwritten accent font — perfect for a signature feel */}
              <span className="about-signature-name">[Yashasvi Chaturvedi]</span>
              <span className="about-signature-role">Host · Ghar In Banaras</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN — image and pull quote */}
        <div ref={rightRef} className="about-right">

          {/* The main image */}
          <div className="about-img-wrapper">
            <img
              src={sunriseImg}
              alt="Sunrise over the Ganga from the balcony of Ghar In Banaras"
              className="about-img"
            />
            {/* Decorative frame — a shifted border behind the image */}
            {/* Pure CSS, no extra HTML needed — done with ::after in CSS */}
          </div>

          {/* Pull quote — a short emotional line that floats near the image */}
          <blockquote className="about-quote">
            <p>
              "The Ganga at sunrise is something you don't just see.
              You feel it in your chest — quiet, enormous, and ancient."
            </p>
            {/* The decorative opening quotation mark is added via CSS ::before */}
          </blockquote>

          {/* Small stat pills — quick trust builders */}
          <div className="about-stats">
            <div className="about-stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Years of Banaras</span>
            </div>
            <div className="about-stat">
              <span className="stat-number">1</span>
              <span className="stat-label">Perfect Room</span>
            </div>
            <div className="about-stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Ganga View</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default About