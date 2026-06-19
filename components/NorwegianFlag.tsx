'use client';

export function NorwegianFlag({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`inline-block ${className}`} style={{ fontSize: size }}>🇳🇴</span>
  );
}

export function FlagRow() {
  return (
    <div className="flex justify-center gap-2 flex-wrap py-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="flag-wave text-2xl"
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          🇳🇴
        </span>
      ))}
    </div>
  );
}

export function FloatingFlags() {
  const flags = ['🇳🇴', '⚽', '🍺', '🏆', '🇳🇴', '⚽', '🍺', '🇳🇴'];
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {flags.map((f, i) => (
        <span
          key={i}
          className="absolute text-3xl opacity-20 float"
          style={{
            left: `${(i * 13 + 5) % 95}%`,
            top: `${(i * 17 + 10) % 85}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${3 + (i % 3)}s`,
          }}
        >
          {f}
        </span>
      ))}
    </div>
  );
}
