import React, { useMemo } from 'react';

/**
 * Lightweight, CSS-animated golden dust particles.
 * Uses pure CSS keyframes and transforms (zero JS animation loops).
 */
export default function GoldenParticles({ count = 18, className = '' }) {
  const particles = useMemo(() => {
    // Deterministic pseudo-random values so SSR/hydration & renders stay stable
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 9301 + 49297;
      const r1 = ((seed * 17) % 1000) / 1000;
      const r2 = ((seed * 31) % 1000) / 1000;
      const r3 = ((seed * 47) % 1000) / 1000;
      const r4 = ((seed * 71) % 1000) / 1000;

      return {
        id: idx,
        left: `${Math.round(r1 * 96 + 2)}%`,
        top: `${Math.round(r2 * 92 + 4)}%`,
        size: r3 > 0.72 ? 3 : r3 > 0.35 ? 2 : 1.5,
        duration: `${(6 + r4 * 8).toFixed(1)}s`,
        delay: `${(r2 * -9).toFixed(1)}s`,
        driftX: `${Math.round((r1 - 0.5) * 34)}px`,
        driftY: `${Math.round(-18 - r3 * 28)}px`,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="golden-particle absolute rounded-full bg-champagne"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: '0 0 8px rgba(214, 184, 121, 0.55)',
            animationDuration: p.duration,
            animationDelay: p.delay,
            '--drift-x': p.driftX,
            '--drift-y': p.driftY,
          }}
        />
      ))}
    </div>
  );
}
