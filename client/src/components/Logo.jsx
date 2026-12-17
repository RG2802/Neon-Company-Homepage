export default function Logo({ light = false }) {
  // Header (white background): orange tile with a white N.
  // Footer (orange background): white tile with an orange N.
  const tile = light ? '#ffffff' : `url(#lg-tile)`;
  const mark = light ? '#ea580c' : '#ffffff';
  const orbit = light ? '#ea580c' : '#ffffff';
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#home" aria-label="Neon home">
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <defs>
          <linearGradient id="lg-tile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fb923c" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill={tile} />
        <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(-28 24 24)" fill="none" stroke={orbit} strokeOpacity=".5" strokeWidth="1.3" />
        <path d="M15 34V14l18 20V14" fill="none" stroke={mark} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38.5" cy="14.5" r="2.4" fill={mark} />
      </svg>
      <span className="logo__text">
        <strong>NEON</strong>
        <small>Global Trade and Logistics</small>
      </span>
    </a>
  );
}
