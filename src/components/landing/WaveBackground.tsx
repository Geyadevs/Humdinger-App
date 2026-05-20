export function WaveBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <svg
        className="absolute -top-10 left-0 w-[200%] h-64 opacity-20 animate-wave"
        viewBox="0 0 2400 200"
        fill="none"
      >
        <path
          d="M0 100 Q 300 20 600 100 T 1200 100 T 1800 100 T 2400 100"
          stroke="url(#g1)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 140 Q 300 60 600 140 T 1200 140 T 1800 140 T 2400 140"
          stroke="url(#g1)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="oklch(0.58 0.24 357)" />
            <stop offset="100%" stopColor="oklch(0.72 0.22 330)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl opacity-40"
           style={{ background: "var(--gradient-glow)" }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
           style={{ background: "var(--gradient-glow)" }} />
    </div>
  );
}
