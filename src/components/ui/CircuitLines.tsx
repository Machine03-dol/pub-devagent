const CircuitLines = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      fill="none"
    >
      <style>{`
        .circuit-line { stroke: hsl(var(--primary) / 0.2); }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; stroke-width: 1.5; }
          50% { opacity: 0.8; stroke-width: 2.5; }
        }
      `}</style>
      <path d="M -20 200 Q 80 200, 80 300 Q 80 400, 160 400 Q 240 400, 240 500 Q 240 600, 160 700" className="circuit-line animate-pulse-glow" strokeWidth="1.5" />
      <path d="M -20 400 Q 60 400, 60 500 Q 60 600, 120 650 Q 180 700, 180 800 L 180 920" className="circuit-line animate-pulse-glow" style={{ animationDelay: "1s" }} strokeWidth="1.5" />
      <path d="M 1460 100 Q 1380 100, 1380 200 Q 1380 300, 1300 350 Q 1220 400, 1220 500" className="circuit-line animate-pulse-glow" style={{ animationDelay: "0.5s" }} strokeWidth="1.5" />
      <path d="M 1460 500 Q 1400 500, 1400 600 Q 1400 700, 1340 750 L 1340 920" className="circuit-line animate-pulse-glow" style={{ animationDelay: "1.5s" }} strokeWidth="1.5" />
      <circle cx="80" cy="300" r="3" fill="hsl(var(--primary) / 0.6)" />
      <circle cx="240" cy="500" r="3" fill="hsl(var(--primary) / 0.6)" />
    </svg>
  </div>
);

export default CircuitLines;
