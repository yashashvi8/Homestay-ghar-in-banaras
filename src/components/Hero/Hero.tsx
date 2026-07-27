import sunriseImg from '../../assets/images/Sunrise-Balcony.jpeg'
import '../../styles/Hero.css'

function Hero() {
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

        <div className="hero-badge">
          <span>✦</span>
          <span className="badge-text">On the banks of the Ganga</span>
          <span>✦</span>
        </div>

        <h1 className="hero-heading">
          Wake Up to the
          <span className="hero-heading-highlight"> Ganga.</span>
          <br />
          <em>Sleep in Art.</em>
        </h1>

        <p className="hero-sub">
          A handcrafted room with a private balcony overlooking the Ganga river.
          <br />
          Banaras, in all its magic — right outside your window.
        </p>

        <div className="hero-cta">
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

export default Hero