import { useState, useEffect } from 'react'
import logo from '../../assets/images/logo.jpeg'
import '../../styles/Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)//false as mobile menu is closed
  const [isScrolled, setIsScrolled] = useState<boolean>(false)//false means user has not scrolled enough

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)//Cleanup listner so when page changes everything cleans up
  }, [])

//  Till now this happens -> React renders the component.
// -> useEffect registers the scroll listener.
// -> The browser calls handleScroll() whenever the user scrolls.

  const toggleMenu = () => setIsMenuOpen((prev) => !prev) //this checks if menu open, true->false->true->false
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>

      <div className="navbar-logo">
        <img src={logo} alt="Ghar In Banaras Logo" className="logo-img" />
        <div className="logo-text">
          <span className="logo-ghar">Ghar in</span>
          <span className="logo-banaras">BANARAS</span>
        </div>
      </div>

      <ul className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
        <li><a href="#home"    className="nav-link" onClick={closeMenu}>Home</a></li>
        <li><a href="#about"   className="nav-link" onClick={closeMenu}>Our Story</a></li>
        <li><a href="#rooms"   className="nav-link" onClick={closeMenu}>The Room</a></li>
        <li><a href="#gallery" className="nav-link" onClick={closeMenu}>Gallery</a></li>
        <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
      </ul>

      {/* desktop screen */}
      <a href="#booking" className="nav-book-btn nav-book-btn-desktop">
        Book Now
      </a>

      {/* mobile screen */}
      <button
        className={`hamburger ${isMenuOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </nav>
  )
}

export default Navbar