import React from 'react';

export default function ScrollProgress({ progress }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-ivory/[0.06]"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-champagne-dim via-champagne to-champagne-light transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
