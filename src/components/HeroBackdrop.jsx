export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="hero-gradient absolute inset-0" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 520" preserveAspectRatio="none">
        <defs>
          <filter id="blur-wide" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="blur-thin" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <linearGradient id="violet-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8f7bff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#b9a6ff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gold-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#ffcf8a" stopOpacity="0" />
            <stop offset="0.6" stopColor="#ffcf8a" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ff9e5e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g filter="url(#blur-wide)" fill="none" strokeLinecap="round">
          <path d="M-60 400 C 260 300, 440 500, 780 360 S 1220 210, 1500 320" stroke="url(#violet-line)" strokeWidth="80" />
          <path d="M300 520 C 620 420, 900 520, 1180 380 S 1420 330, 1520 420" stroke="url(#gold-line)" strokeWidth="90" />
        </g>
        <g filter="url(#blur-thin)" fill="none" strokeLinecap="round">
          <path d="M-40 330 C 260 250, 480 420, 800 300 S 1240 160, 1500 250" stroke="url(#violet-line)" strokeWidth="6" />
          <path d="M-40 360 C 280 280, 500 450, 820 330 S 1260 190, 1500 280" stroke="url(#violet-line)" strokeWidth="3" />
          <path d="M520 470 C 800 400, 1000 470, 1240 350 S 1420 330, 1500 390" stroke="url(#gold-line)" strokeWidth="5" />
        </g>
      </svg>
    </div>
  );
}
