import React, { useEffect, useMemo, useRef } from 'react';

/**
 * Modular, non-intrusive Midnight Memories background upgrade.
 * Combines exactly the 6 requested effects (no aurora waves):
 *  1. Golden floating particles
 *  2. Interactive constellation (canvas)
 *  3. Mouse-following golden glow (fine pointers only)
 *  4. Floating flower petals (SVG, ivory & antique champagne)
 *  5. Golden sparkle rain (delicate falling light streaks)
 *  6. 3D parallax background (layered depth reacting to scroll & pointer)
 *
 * Uses a single ref-driven rAF loop for canvas + pointer glow + 3D parallax
 * (zero React re-renders per frame) and pure CSS keyframes for ambient layers.
 */
function seededRandom(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export default function CinematicBackground() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const parallaxFarRef = useRef(null);
  const parallaxMidRef = useRef(null);
  const parallaxNearRef = useRef(null);

  // 1. Golden floating particles across two depth tiers (CSS animated)
  const floatingParticles = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const r1 = seededRandom(i + 11);
      const r2 = seededRandom(i + 47);
      const r3 = seededRandom(i + 89);
      const r4 = seededRandom(i + 131);
      return {
        id: i,
        depth: i % 3 === 0 ? 'near' : 'far',
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        top: `${(r2 * 94 + 3).toFixed(2)}%`,
        size: r3 > 0.78 ? 3.2 : r3 > 0.42 ? 2.2 : 1.4,
        duration: `${(7 + r4 * 9).toFixed(1)}s`,
        delay: `${(-r2 * 12).toFixed(1)}s`,
        driftX: `${Math.round((r1 - 0.5) * 42)}px`,
        driftY: `${Math.round(-22 - r3 * 36)}px`,
        opacity: (0.28 + r4 * 0.42).toFixed(2),
      };
    });
  }, []);

  // 4. Floating flower petals (delicate muted ivory & champagne-rose SVG shapes)
  const petals = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => {
      const r1 = seededRandom(i + 211);
      const r2 = seededRandom(i + 257);
      const r3 = seededRandom(i + 293);
      const r4 = seededRandom(i + 347);
      const colors = [
        'rgba(244, 239, 230, 0.34)', // soft ivory
        'rgba(232, 211, 162, 0.30)', // champagne blush
        'rgba(214, 184, 121, 0.24)', // antique gold
        'rgba(237, 224, 212, 0.28)', // warm pearl
      ];
      return {
        id: i,
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        size: Math.round(11 + r2 * 10),
        duration: `${(14 + r3 * 12).toFixed(1)}s`,
        delay: `${(-r4 * 24).toFixed(1)}s`,
        swayX: `${Math.round((r1 - 0.5) * 90)}px`,
        spin: `${Math.round(r2 > 0.5 ? 240 + r3 * 180 : -(240 + r3 * 180))}deg`,
        color: colors[i % colors.length],
        hideOnMobile: i >= 8,
      };
    });
  }, []);

  // 5. Golden sparkle rain (slender vertical streaks drifting down softly)
  const sparkleDrops = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => {
      const r1 = seededRandom(i + 409);
      const r2 = seededRandom(i + 457);
      const r3 = seededRandom(i + 503);
      const r4 = seededRandom(i + 557);
      return {
        id: i,
        left: `${(r1 * 98 + 1).toFixed(2)}%`,
        height: Math.round(28 + r2 * 52),
        duration: `${(5.5 + r3 * 6.5).toFixed(1)}s`,
        delay: `${(-r4 * 12).toFixed(1)}s`,
        opacity: (0.14 + r2 * 0.24).toFixed(2),
        hasTip: r3 > 0.45,
        hideOnMobile: i >= 11,
      };
    });
  }, []);

  // 2. Interactive constellation + 3. Mouse-following golden glow + 6. 3D parallax driver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    let prefersReduced = reducedMotionQuery.matches;
    let isTouchOnly = coarsePointerQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Smooth pointer state (in viewport coordinates + normalized -1..1)
    const pointer = {
      active: false,
      targetX: width * 0.5,
      targetY: height * 0.4,
      x: width * 0.5,
      y: height * 0.4,
    };

    let scrollY = window.scrollY || 0;
    let smoothScrollY = scrollY;
    let stars = [];
    let rafId = null;
    let isRunning = true;

    const createStars = () => {
      const count = width < 640 ? 28 : width < 1024 ? 48 : 68;
      stars = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.08 + Math.random() * 0.16;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 5 === 0 ? 1.85 : i % 2 === 0 ? 1.25 : 0.85,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.008 + Math.random() * 0.015,
          isGold: i % 3 !== 0,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawConstellation = (allowMotion) => {
      ctx.clearRect(0, 0, width, height);

      const linkDist = width < 640 ? 92 : 132;
      const pointerLinkDist = 175;
      const len = stars.length;

      // Subtle vertical scroll offset applied to stars for seamless wrap-around parallax
      const scrollShift = allowMotion ? -(smoothScrollY * 0.04) : 0;
      const wrapY = (y) => (((y + scrollShift) % height) + height) % height;

      // Update positions & draw nodes
      for (let i = 0; i < len; i += 1) {
        const s = stars[i];
        if (allowMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += s.twinkleSpeed;

          // Subtle cursor attraction when nearby
          if (pointer.active && !isTouchOnly) {
            const dx = pointer.x - s.x;
            const dy = pointer.y - wrapY(s.y);
            const distSq = dx * dx + dy * dy;
            if (distSq > 400 && distSq < pointerLinkDist * pointerLinkDist) {
              const pull = 0.00018;
              s.x += dx * pull;
              s.y += dy * pull;
            }
          }

          if (s.x < -10) s.x = width + 10;
          else if (s.x > width + 10) s.x = -10;
          if (s.y < -10) s.y = height + 10;
          else if (s.y > height + 10) s.y = -10;
        }
      }

      // Draw star-to-star links
      ctx.lineWidth = 0.65;
      for (let i = 0; i < len; i += 1) {
        const a = stars[i];
        const ay = wrapY(a.y);

        for (let j = i + 1; j < len; j += 1) {
          const b = stars[j];
          const by = wrapY(b.y);
          const dx = a.x - b.x;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.2;
            ctx.strokeStyle = `rgba(214, 184, 121, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, ay);
            ctx.lineTo(b.x, by);
            ctx.stroke();
          }
        }

        // Draw cursor-to-star interactive lines
        if (allowMotion && pointer.active && !isTouchOnly) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - ay;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerLinkDist) {
            const alpha = (1 - dist / pointerLinkDist) * 0.36;
            ctx.strokeStyle = `rgba(232, 211, 162, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(a.x, ay);
            ctx.stroke();
          }
        }

        // Draw glowing star dot
        const twinkle = 0.45 + 0.55 * Math.sin(a.phase);
        const alpha = (a.isGold ? 0.28 : 0.22) + twinkle * 0.38;
        ctx.fillStyle = a.isGold
          ? `rgba(214, 184, 121, ${alpha.toFixed(3)})`
          : `rgba(244, 239, 230, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, ay, a.radius, 0, Math.PI * 2);
        ctx.fill();

        // Soft halo on brighter stars
        if (a.radius > 1.6) {
          ctx.fillStyle = `rgba(214, 184, 121, ${(alpha * 0.16).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(a.x, ay, a.radius * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const applyParallaxAndGlow = () => {
      // Smoothly lerp pointer & scroll
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      smoothScrollY += (scrollY - smoothScrollY) * 0.07;

      const nx = width > 0 ? (pointer.x / width - 0.5) * 2 : 0;
      const ny = height > 0 ? (pointer.y / height - 0.5) * 2 : 0;

      // 3. Mouse-following golden glow
      if (glowRef.current) {
        if (isTouchOnly || prefersReduced) {
          glowRef.current.style.opacity = '0';
        } else {
          glowRef.current.style.opacity = pointer.active ? '1' : '0.45';
          glowRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
        }
      }

      // 6. 3D parallax layered depth (pointer tilt + continuous normalized scroll shift)
      if (!prefersReduced) {
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - height,
          1
        );
        const scrollRatio = Math.min(Math.max(smoothScrollY / maxScroll, 0), 1);
        const sFar = (scrollRatio - 0.5) * -32;
        const sMid = (scrollRatio - 0.5) * -58;
        const sNear = (scrollRatio - 0.5) * -86;

        if (parallaxFarRef.current) {
          parallaxFarRef.current.style.transform = `perspective(1200px) translate3d(${(-nx * 10).toFixed(1)}px, ${(sFar - ny * 8).toFixed(1)}px, -80px) rotateX(${(ny * 0.8).toFixed(2)}deg) rotateY(${(-nx * 0.8).toFixed(2)}deg)`;
        }
        if (parallaxMidRef.current) {
          parallaxMidRef.current.style.transform = `perspective(1200px) translate3d(${(-nx * 20).toFixed(1)}px, ${(sMid - ny * 15).toFixed(1)}px, 0px) rotateX(${(ny * 1.4).toFixed(2)}deg) rotateY(${(-nx * 1.4).toFixed(2)}deg)`;
        }
        if (parallaxNearRef.current) {
          parallaxNearRef.current.style.transform = `perspective(1200px) translate3d(${(-nx * 32).toFixed(1)}px, ${(sNear - ny * 22).toFixed(1)}px, 40px)`;
        }
      }
    };

    const tick = () => {
      if (!isRunning || document.hidden) return;
      applyParallaxAndGlow();
      drawConstellation(!prefersReduced);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      pointer.active = true;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (isRunning && !prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMotionChange = (e) => {
      prefersReduced = e.matches;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (prefersReduced) {
        applyParallaxAndGlow();
        drawConstellation(false);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerTypeChange = (e) => {
      isTouchOnly = e.matches;
    };

    resize();
    if (prefersReduced) {
      applyParallaxAndGlow();
      drawConstellation(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotionQuery.addEventListener?.('change', onMotionChange);
    coarsePointerQuery.addEventListener?.('change', onPointerTypeChange);

    return () => {
      isRunning = false;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery.removeEventListener?.('change', onMotionChange);
      coarsePointerQuery.removeEventListener?.('change', onPointerTypeChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      {/* 6. 3D Parallax Depth Plane — Far Layer (deep velvet depth & faint ambient light orbs) */}
      <div
        ref={parallaxFarRef}
        className="parallax-layer absolute -inset-12 will-change-transform"
      >
        <div
          className="absolute left-[12%] top-[14%] h-[380px] w-[380px] rounded-full opacity-55 sm:h-[520px] sm:w-[520px]"
          style={{
            background:
              'radial-gradient(circle, rgba(214,184,121,0.08) 0%, rgba(214,184,121,0.02) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute bottom-[10%] right-[8%] h-[420px] w-[420px] rounded-full opacity-50 sm:h-[560px] sm:w-[560px]"
          style={{
            background:
              'radial-gradient(circle, rgba(232,211,162,0.07) 0%, rgba(214,184,121,0.015) 48%, transparent 74%)',
          }}
        />
        {/* Faint concentric celestial ring */}
        <div className="absolute left-1/2 top-[48%] h-[580px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/[0.045] sm:h-[820px] sm:w-[820px]" />
        <div className="absolute left-1/2 top-[48%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory/[0.03] sm:h-[600px] sm:w-[600px]" />
      </div>

      {/* 6. 3D Parallax Depth Plane — Mid Layer (soft champagne bokeh orbs + far golden dust) */}
      <div
        ref={parallaxMidRef}
        className="parallax-layer absolute -inset-10 will-change-transform"
      >
        <div
          className="absolute right-[22%] top-[28%] h-44 w-44 rounded-full blur-2xl"
          style={{ background: 'rgba(214, 184, 121, 0.05)' }}
        />
        <div
          className="absolute bottom-[28%] left-[18%] h-52 w-52 rounded-full blur-3xl"
          style={{ background: 'rgba(244, 239, 230, 0.035)' }}
        />
        {/* 1. Golden floating particles — far tier */}
        {floatingParticles
          .filter((p) => p.depth === 'far')
          .map((p) => (
            <span
              key={p.id}
              className="golden-particle absolute rounded-full bg-champagne"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                boxShadow: '0 0 8px rgba(214, 184, 121, 0.45)',
                animationDuration: p.duration,
                animationDelay: p.delay,
                '--drift-x': p.driftX,
                '--drift-y': p.driftY,
              }}
            />
          ))}
      </div>

      {/* 2. Interactive Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
      />

      {/* 5. Golden Sparkle Rain */}
      <div className="absolute inset-0 overflow-hidden">
        {sparkleDrops.map((drop) => (
          <span
            key={drop.id}
            className={`sparkle-drop absolute -top-24 w-px rounded-full ${
              drop.hideOnMobile ? 'hidden sm:block' : 'block'
            }`}
            style={{
              left: drop.left,
              height: `${drop.height}px`,
              opacity: drop.opacity,
              background:
                'linear-gradient(180deg, transparent 0%, rgba(214,184,121,0.55) 75%, rgba(244,239,230,0.92) 100%)',
              animationDuration: drop.duration,
              animationDelay: drop.delay,
            }}
          >
            {drop.hasTip && (
              <span
                className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ivory"
                style={{
                  boxShadow:
                    '0 0 6px rgba(232, 211, 162, 0.9), 0 0 12px rgba(214, 184, 121, 0.5)',
                }}
              />
            )}
          </span>
        ))}
      </div>

      {/* 4. Floating Flower Petals */}
      <div className="absolute inset-0 overflow-hidden">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className={`floating-petal absolute -top-10 ${
              petal.hideOnMobile ? 'hidden sm:block' : 'block'
            }`}
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.25)}px`,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
              '--petal-sway': petal.swayX,
              '--petal-spin': petal.spin,
            }}
          >
            <svg
              viewBox="0 0 24 30"
              className="h-full w-full drop-shadow-[0_0_6px_rgba(214,184,121,0.18)]"
              fill="none"
            >
              <path
                d="M12 1C18.5 5 23 12 21 19.5C19 26 14 29 12 29C10 29 5 26 3 19.5C1 12 5.5 5 12 1Z"
                fill={petal.color}
              />
              <path
                d="M12 3C12 11 11.5 19 12 27"
                stroke="rgba(244,239,230,0.22)"
                strokeWidth="0.7"
              />
            </svg>
          </span>
        ))}
      </div>

      {/* 6. 3D Parallax Depth Plane — Near Layer (closer glowing particles) */}
      <div
        ref={parallaxNearRef}
        className="parallax-layer absolute -inset-16 will-change-transform"
      >
        {/* 1. Golden floating particles — near tier */}
        {floatingParticles
          .filter((p) => p.depth === 'near')
          .map((p) => (
            <span
              key={p.id}
              className="golden-particle absolute rounded-full bg-champagne-light"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size + 0.8}px`,
                height: `${p.size + 0.8}px`,
                opacity: p.opacity,
                boxShadow: '0 0 12px rgba(232, 211, 162, 0.7)',
                animationDuration: p.duration,
                animationDelay: p.delay,
                '--drift-x': p.driftX,
                '--drift-y': p.driftY,
              }}
            />
          ))}
      </div>

      {/* 3. Mouse-Following Golden Glow */}
      <div
        ref={glowRef}
        className="pointer-glow absolute left-0 top-0 h-[380px] w-[380px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform sm:h-[480px] sm:w-[480px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214,184,121,0.14) 0%, rgba(214,184,121,0.055) 34%, rgba(214,184,121,0.015) 56%, transparent 72%)',
        }}
      />

      {/* Subtle editorial vignette to keep edges crisp & text legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 42%, rgba(9,9,9,0.58) 100%)',
        }}
      />
    </div>
  );
}
