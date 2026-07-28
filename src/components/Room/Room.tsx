// Room.tsx
// "The Room" section — gallery grid layout with feature highlights


import roomImg from '../../assets/images/Full-Bedroom-Closed-window.png'
import '../../styles/Room.css'

const features = [
  { icon: '🌅', label: 'Sunrise View' },
  { icon: '🚿', label: 'Private Washroom' },
  { icon: '❄️', label: 'Air Conditioning' },
  { icon: '☕', label: 'Kettle & Chai' },
  { icon: '💻', label: 'Working Space' },
]

function Room() {
  return (
    <section className="room" id="rooms">

      <div className="room-tagline">
        <span className="room-label">✦ The Room ✦</span>
        <h2 className="room-heading">
          One room. <em>Everything you need.</em>
        </h2>
      </div>

      <div className="room-body">

        <div className="room-img-wrapper">
          <img
            src={roomImg}
            alt="The room at Ghar In Banaras with a view of the Ganga"
            className="room-img"
          />
        </div>

        <div className="room-details">

          <div className="room-features">
            {features.map((feature) => (
              <div key={feature.label} className="room-feature-card">
                <span className="room-feature-icon">{feature.icon}</span>
                <span className="room-feature-label">{feature.label}</span>
              </div>
            ))}
          </div>

          <div className="room-price-box">
            <div className="room-price">
              <span className="room-price-amount">₹2,200</span>
              <span className="room-price-unit">/ night</span>
            </div>
            <a href="#booking" className="room-book-btn">
              Book Now
            </a>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Room