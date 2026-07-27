// GangaScene.jsx
// This component is a pure SVG illustration
// No images — everything is drawn with SVG shapes and CSS animations
// SVG = Scalable Vector Graphics — like drawing with code
// It scales perfectly to any screen size without pixelation
import '../../styles/GangaScene.css'
function GangaScene() {
  return (
    <svg
      className="ganga-scene"
      viewBox="0 0 1440 900"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      // preserveAspectRatio="xMidYMid slice" means:
      // center the SVG and crop edges if needed — like object-fit: cover
    >
      {/* ── DEFINITIONS ── */}
      {/* gradients and filters are defined here, used below */}
      <defs>

        {/* Sky gradient — dark blue-purple at top, saffron at horizon */}
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#1a0533" /> {/* deep purple-black */}
          <stop offset="40%"  stopColor="#3d1c6e" /> {/* purple */}
          <stop offset="70%"  stopColor="#c4621a" /> {/* deep orange */}
          <stop offset="85%"  stopColor="#E8873A" /> {/* saffron */}
          <stop offset="100%" stopColor="#ffc87a" /> {/* light gold at horizon */}
        </linearGradient>

        {/* Sun glow gradient — white hot center, orange edges */}
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#ffffff" />
          <stop offset="30%"  stopColor="#fff3a0" />
          <stop offset="70%"  stopColor="#E8873A" />
          <stop offset="100%" stopColor="#c4621a" stopOpacity="0" />
        </radialGradient>

        {/* Sun outer atmospheric glow */}
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#E8873A" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#E8873A" stopOpacity="0" />
        </radialGradient>

        {/* River gradient — darker at edges, lighter where sun reflects */}
        <linearGradient id="riverGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffc87a" stopOpacity="0.9" />
          <stop offset="40%"  stopColor="#7EB8C9" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#4a8fa3" />
        </linearGradient>

        {/* Sun reflection on water */}
        <linearGradient id="reflectionGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="50%"  stopColor="#ffc87a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#E8873A" stopOpacity="0" />
        </linearGradient>

        {/* Soft blur filter for glow effects */}
        <filter id="blur-sm">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="blur-lg">
          <feGaussianBlur stdDeviation="20" />
        </filter>

      </defs>

      {/* ── SKY ── */}
      <rect
        x="0" y="0"
        width="1440" height="620"
        fill="url(#skyGrad)"
      />

      {/* ── STARS ── */}
      {/* Small white dots in the upper sky area */}
      {/* They will fade out as the sun rises — handled by CSS animation */}
      <g className="stars">
        {[
          [100,60],[200,30],[350,80],[500,40],[650,20],[800,70],
          [950,35],[1100,55],[1250,25],[1350,75],[150,120],[400,100],
          [700,90],[1000,110],[1300,95],[250,150],[600,130],[900,140],
        ].map(([x, y], i) => (
          // Each star is a tiny circle
          // We use .map() to create many elements from an array
          // i is the index — used to stagger animation delays
          <circle
            key={i}
            cx={x} cy={y}
            r="1.5"
            fill="white"
            opacity="0.8"
            className="star"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </g>

      {/* ── SUN ATMOSPHERIC GLOW ── */}
      {/* Large soft glow behind the sun — atmosphere effect */}
      <circle
        cx="720" cy="480"
        r="180"
        fill="url(#sunGlow)"
        filter="url(#blur-lg)"
        className="sun-atmosphere"
      />

      {/* ── SUN ── */}
      {/* The actual sun circle */}
      <circle
        cx="720" cy="480"
        r="55"
        fill="url(#sunGrad)"
        className="sun"
      />

      {/* Sun inner bright core */}
      <circle
        cx="720" cy="480"
        r="30"
        fill="white"
        opacity="0.9"
        className="sun-core"
      />

      {/* ── SUN RAYS ── */}
      {/* Lines radiating from the sun */}
      <g className="sun-rays" style={{ transformOrigin: '720px 480px' }}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          // Calculate ray start and end points using trigonometry
          // Each ray starts at edge of sun (r=65) and extends outward (r=120)
          const rad = (angle * Math.PI) / 180
          const x1 = 720 + Math.cos(rad) * 65
          const y1 = 480 + Math.sin(rad) * 65
          const x2 = 720 + Math.cos(rad) * 120
          const y2 = 480 + Math.sin(rad) * 120
          return (
            <line
              key={i}
              x1={x1} y1={y1}
              x2={x2} y2={y2}
              stroke="#ffc87a"
              strokeWidth="2"
              opacity="0.6"
            />
          )
        })}
      </g>

      {/* ── GHAT SILHOUETTES (far bank) ── */}
      {/* Distant temple and building shapes on the far side of Ganga */}
      {/* Dark silhouettes against the bright sky */}

      {/* Far left buildings */}
      <rect x="0"   y="430" width="60"  height="150" fill="#1a0a2e" opacity="0.9"/>
      <rect x="60"  y="410" width="40"  height="170" fill="#1a0a2e" opacity="0.9"/>
      <rect x="100" y="440" width="80"  height="140" fill="#1a0a2e" opacity="0.9"/>

      {/* Temple with shikhara (spire) — left side */}
      {/* A shikhara is the curved tower on top of Hindu temples */}
      <rect x="180" y="420" width="50" height="160" fill="#1a0a2e" opacity="0.9"/>
      {/* Shikhara is a triangle/polygon on top */}
      <polygon
        points="155,420 205,340 255,420"
        fill="#1a0a2e"
        opacity="0.9"
      />
      {/* Small flag on top of shikhara */}
      <line x1="205" y1="340" x2="205" y2="310" stroke="#E8873A" strokeWidth="2"/>
      <polygon points="205,310 225,318 205,326" fill="#E8873A"/>

      {/* More buildings center-left */}
      <rect x="260" y="445" width="70" height="135" fill="#1a0a2e" opacity="0.85"/>
      <rect x="330" y="430" width="45" height="150" fill="#1a0a2e" opacity="0.85"/>

      {/* Second temple — center */}
      <rect x="375" y="425" width="55" height="155" fill="#1a0a2e" opacity="0.9"/>
      <polygon
        points="348,425 402,355 458,425"
        fill="#1a0a2e"
        opacity="0.9"
      />
      <line x1="402" y1="355" x2="402" y2="325" stroke="#E8873A" strokeWidth="2"/>
      <polygon points="402,325 422,333 402,341" fill="#E8873A"/>

      {/* Buildings continuing right */}
      <rect x="460" y="450" width="90"  height="130" fill="#1a0a2e" opacity="0.8"/>
      <rect x="550" y="435" width="60"  height="145" fill="#1a0a2e" opacity="0.85"/>
      <rect x="610" y="455" width="100" height="125" fill="#1a0a2e" opacity="0.75"/>

      {/* Center-right buildings */}
      <rect x="760" y="445" width="75"  height="135" fill="#1a0a2e" opacity="0.8"/>
      <rect x="835" y="430" width="50"  height="150" fill="#1a0a2e" opacity="0.85"/>

      {/* Third temple — right */}
      <rect x="890" y="420" width="55" height="160" fill="#1a0a2e" opacity="0.9"/>
      <polygon
        points="863,420 917,348 973,420"
        fill="#1a0a2e"
        opacity="0.9"
      />
      <line x1="917" y1="348" x2="917" y2="318" stroke="#E8873A" strokeWidth="2"/>
      <polygon points="917,318 937,326 917,334" fill="#E8873A"/>

      {/* Far right buildings */}
      <rect x="975"  y="440" width="80"  height="140" fill="#1a0a2e" opacity="0.8"/>
      <rect x="1055" y="425" width="55"  height="155" fill="#1a0a2e" opacity="0.85"/>
      <rect x="1110" y="445" width="95"  height="135" fill="#1a0a2e" opacity="0.75"/>
      <rect x="1205" y="430" width="70"  height="150" fill="#1a0a2e" opacity="0.85"/>
      <rect x="1275" y="420" width="50"  height="160" fill="#1a0a2e" opacity="0.9"/>
      <rect x="1325" y="440" width="115" height="140" fill="#1a0a2e" opacity="0.8"/>

      {/* Ghat steps — sloped lines going down to water */}
      <polygon
        points="0,580 200,540 400,555 600,545 800,550 1000,542 1200,548 1440,535 1440,580"
        fill="#2a1545"
        opacity="0.9"
      />

      {/* ── RIVER ── */}
      {/* The Ganga — fills bottom portion of scene */}
      <rect
        x="0" y="560"
        width="1440" height="340"
        fill="url(#riverGrad)"
      />

      {/* Sun reflection on water — bright vertical strip */}
      <ellipse
        cx="720" cy="700"
        rx="40" ry="180"
        fill="url(#reflectionGrad)"
        className="sun-reflection"
      />

      {/* ── RIVER WAVES ── */}
      {/* Horizontal wavy lines across the river */}
      {/* Each wave is a path with a gentle S-curve */}
      {/* CSS animation moves them horizontally */}
      <g className="waves">

        <path
          d="M-100,590 Q260,578 500,590 Q740,602 980,590 Q1220,578 1540,590"
          fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"
          className="wave wave-1"
        />
        <path
          d="M-100,610 Q200,598 440,610 Q680,622 920,610 Q1160,598 1540,610"
          fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"
          className="wave wave-2"
        />
        <path
          d="M-100,635 Q300,623 540,635 Q780,647 1020,635 Q1260,623 1540,635"
          fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"
          className="wave wave-3"
        />
        <path
          d="M-100,660 Q250,648 490,660 Q730,672 970,660 Q1210,648 1540,660"
          fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1"
          className="wave wave-4"
        />
        <path
          d="M-100,690 Q350,678 590,690 Q830,702 1070,690 Q1310,678 1540,690"
          fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"
          className="wave wave-5"
        />

      </g>

      {/* ── BOAT ── */}
      {/* A simple traditional Indian boat shape */}
      {/* Animated to slowly drift left to right */}
      <g className="boat">
        {/* Boat hull — curved bottom shape */}
        <path
          d="M340,640 Q360,655 420,655 Q480,655 500,640 Z"
          fill="#3d1c6e"
        />
        {/* Boat top edge */}
        <path
          d="M340,640 Q420,632 500,640"
          fill="none" stroke="#7B6BAE" strokeWidth="2"
        />
        {/* Mast — vertical pole */}
        <line x1="420" y1="632" x2="420" y2="600" stroke="#2a1545" strokeWidth="2.5"/>
        {/* Sail */}
        <path
          d="M420,602 L420,628 L450,618 Z"
          fill="#E8873A"
          opacity="0.8"
        />
        {/* Boatman silhouette */}
        <ellipse cx="390" cy="638" rx="6" ry="8" fill="#1a0a2e"/>
        <circle  cx="390" cy="628" r="5"         fill="#1a0a2e"/>
        {/* Oar */}
        <line x1="384" y1="633" x2="365" y2="648" stroke="#1a0a2e" strokeWidth="2"/>
      </g>

      {/* Second smaller boat far right */}
      <g className="boat-2">
        <path
          d="M1050,670 Q1065,682 1110,682 Q1155,682 1170,670 Z"
          fill="#2a1545"
        />
        <path
          d="M1050,670 Q1110,663 1170,670"
          fill="none" stroke="#574D85" strokeWidth="1.5"
        />
        <line x1="1110" y1="663" x2="1110" y2="638" stroke="#1a0a2e" strokeWidth="2"/>
        <path d="M1110,640 L1110,660 L1132,652 Z" fill="#E8873A" opacity="0.7"/>
        <ellipse cx="1085" cy="668" rx="5" ry="7" fill="#1a0a2e"/>
        <circle  cx="1085" cy="660" r="4"         fill="#1a0a2e"/>
      </g>

      {/* ── BIRDS ── */}
      {/* Simple V-shapes flying across the sky */}
      {/* CSS animation moves them from left to right */}

      <g className="birds-group-1">
        {/* Each bird is two curved lines forming a V shape */}
        <path d="M0,200 Q8,194 16,200"   fill="none" stroke="#c4a882" strokeWidth="1.5"/>
        <path d="M25,190 Q33,184 41,190" fill="none" stroke="#c4a882" strokeWidth="1.5"/>
        <path d="M15,210 Q23,204 31,210" fill="none" stroke="#c4a882" strokeWidth="1.5"/>
      </g>

      <g className="birds-group-2">
        <path d="M0,150 Q8,144 16,150"   fill="none" stroke="#c4a882" strokeWidth="1.5"/>
        <path d="M22,160 Q30,154 38,160" fill="none" stroke="#c4a882" strokeWidth="1.5"/>
      </g>

      <g className="birds-group-3">
        <path d="M0,240 Q8,234 16,240"   fill="none" stroke="#c4a882" strokeWidth="1.5"/>
        <path d="M20,230 Q28,224 36,230" fill="none" stroke="#c4a882" strokeWidth="1.5"/>
        <path d="M38,245 Q46,239 54,245" fill="none" stroke="#c4a882" strokeWidth="1.5"/>
        <path d="M10,255 Q18,249 26,255" fill="none" stroke="#c4a882" strokeWidth="1.5"/>
      </g>

      {/* ── FOREGROUND BANK ── */}
      {/* Dark land in the very bottom — our side of the Ganga */}
      <path
        d="M0,860 Q200,820 400,840 Q600,855 800,835 Q1000,818 1200,838 Q1350,850 1440,830 L1440,900 L0,900 Z"
        fill="#0f0520"
      />

      {/* Some foreground vegetation — simple tree shapes */}
      <g className="foreground-trees">
        {/* Tree 1 */}
        <rect x="50"  y="800" width="8"  height="60" fill="#0f0520"/>
        <ellipse cx="54"  cy="795" rx="20" ry="25" fill="#1a1a0a" opacity="0.9"/>

        {/* Tree 2 */}
        <rect x="150" y="810" width="7"  height="50" fill="#0f0520"/>
        <ellipse cx="154" cy="805" rx="16" ry="20" fill="#1a1a0a" opacity="0.9"/>

        {/* Tree 3 — right side */}
        <rect x="1300" y="805" width="8"  height="55" fill="#0f0520"/>
        <ellipse cx="1304" cy="800" rx="18" ry="22" fill="#1a1a0a" opacity="0.9"/>

        {/* Tree 4 — right side */}
        <rect x="1380" y="815" width="7"  height="45" fill="#0f0520"/>
        <ellipse cx="1384" cy="810" rx="14" ry="18" fill="#1a1a0a" opacity="0.9"/>
      </g>

    </svg>
  )
}

export default GangaScene