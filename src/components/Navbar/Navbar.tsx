// Step 1 — Import things we need
import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import logo from '../../assets/images/logo.jpeg'
import './Navbar.css'

// Step 2 — Define the component
function Navbar(){

  // useRef now has a TYPE PARAMETER — useRef<HTMLElement>(null)
  // This tells TypeScript exactly what kind of DOM element this ref will point to
  // HTMLElement is the type for any generic HTML element (div, nav, section etc.)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {

    // TypeScript problem: navRef.current could still be null
    // (if somehow the component unmounted before useEffect ran)
    // So we CHECK first — this is called a "null guard" or "null check"
    if (!navRef.current) return

    // Now TypeScript is 100% sure navRef.current is a real HTMLElement
    // So it allows us to pass it to animate()
    animate(navRef.current, {
      translateY: [-60, 0],
      opacity: [0, 1],
      duration: 800,
      easing: 'easeOutExpo',
    })

    animate('.nav-link', {
      translateY: [-20, 0],
      opacity: [0, 1],
      duration: 600,
      delay: stagger(100),
      easing: 'easeOutQuad',
    })

  }, [])

  // Step 3 — Return JSX
  return (
    <nav ref={navRef} className="navbar">

      <div className="navbar-logo">
        <img src={logo} alt="Ghar In Banaras Logo" className="logo-img" />
        <div className="logo-text">
          <span className="logo-ghar">Ghar in</span>
          <span className="logo-banaras">BANARAS</span>
        </div>
      </div>

      <ul className="navbar-links">
        <li><a href="#home"    className="nav-link">Home</a></li>
        <li><a href="#about"   className="nav-link">Our Story</a></li>
        <li><a href="#rooms"   className="nav-link">The Room</a></li>
        <li><a href="#gallery" className="nav-link">Gallery</a></li>
        <li><a href="#contact" className="nav-link">Contact</a></li>
      </ul>

      <a href="#booking" className="nav-book-btn">
        Book Now
      </a>

    </nav>
  )
}

export default Navbar