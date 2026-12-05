'use client';

import { useEffect, useRef } from 'react';

/**
 * SignalParticlesBackground
 *
 * Direct port of the "signal-particles" canonical source from the ThreeUI
 * predictive-arc bundle (SHA-256 613a2005d18795dbc25a5d0f93c3ae4dfecdfcb939ea6e2c5702b82eb1e4bfff).
 *
 * Variant: signal-particles  |  Mode: dark
 * Runtime: Canvas 2D
 *
 * Props map 1-to-1 to PredictiveArcCanvas configured usage:
 *   speed={1.00}  hue={0}  saturation={1.00}  brightness={1.00}
 */

export interface SignalParticlesProps {
  /** Animation speed multiplier (default 1) */
  speed?: number;
  /** CSS hue-rotate degrees applied via filter (default 0) */
  hue?: number;
  /** CSS saturate multiplier applied via filter (default 1) */
  saturation?: number;
  /** Brightness multiplier for dot colours (default 1) */
  brightness?: number;
  /** 'dark' | 'light'  (default 'dark') */
  mode?: 'dark' | 'light';
  className?: string;
}

export function SignalParticlesBackground({
  speed = 1,
  hue = 0,
  saturation = 1,
  brightness = 1,
  mode = 'dark',
  className = '',
}: SignalParticlesProps) {
  const hostRef   = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Keep a live reference to props so the render loop always sees the latest
  // values without needing to restart the animation.
  const propsRef = useRef({ speed, hue, saturation, brightness, mode });
  propsRef.current = { speed, hue, saturation, brightness, mode };

  useEffect(() => {
    const host   = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ─── Exact renderer from signal-particles.html ───────────────────────────
    const spacing   = 16;   // const spacing = 16;
    const dotRadius = 1.5;  // const dotRadius = 1.5;
    let time = 0;

    let width  = 1;
    let height = 1;

    function resize(w: number, h: number) {
      width  = Math.max(1, w);
      height = Math.max(1, h);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width  = Math.round(width  * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      const { speed: spd, brightness: brt, mode: m } = propsRef.current;
      const isLight = m === 'light';

      ctx!.clearRect(0, 0, width, height);

      const cols = Math.floor(width  / spacing);
      const rows = Math.floor(height / spacing);

      const offsetX = (width  - cols * spacing) / 2;
      const offsetY = (height - rows * spacing) / 2;

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = offsetX + i * spacing;
          const y = offsetY + j * spacing;

          const nx = i * 0.1;
          const ny = j * 0.1;

          const wave1 = Math.sin(nx + time * 0.5) * Math.cos(ny - time * 0.3);
          const wave2 = Math.sin(nx * 0.5 - ny * 0.5 + time * 0.8);
          const value = wave1 + wave2;

          if (value > 0.1) {
            ctx!.beginPath();
            ctx!.arc(x, y, dotRadius, 0, Math.PI * 2);

            // Exact highlight logic from the source
            const highlightCheck = Math.sin(i * 12.34) * Math.cos(j * 56.78);

            if (highlightCheck > 0.98) {
              // Blue highlight — darkened for light mode
              ctx!.fillStyle = isLight ? '#1d4ed8' : '#3b82f6';
            } else if (highlightCheck < -0.98) {
              // Purple highlight — darkened for light mode
              ctx!.fillStyle = isLight ? '#5b21b6' : '#8b5cf6';
            } else {
              const alpha = Math.min(0.6, (value - 0.1) * 0.8);
              ctx!.fillStyle = isLight
                ? `rgba(36, 48, 68, ${alpha})`
                : `rgba(${Math.round(148 * brt)}, ${Math.round(163 * brt)}, ${Math.round(184 * brt)}, ${alpha})`;
            }

            ctx!.fill();
          }
        }
      }

      // time += 0.02;  -> speed-controlled as in the patched NeuformBatchEffects source
      time += 0.02 * spd;
    }
    // ─────────────────────────────────────────────────────────────────────────

    let frame = 0;
    let visible = true;

    const tick = () => {
      draw();
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };

    const ro = new ResizeObserver(() => {
      const b = host!.getBoundingClientRect();
      resize(b.width, b.height);
      draw();
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if ( visible && !frame) frame = requestAnimationFrame(tick);
      if (!visible &&  frame) { cancelAnimationFrame(frame); frame = 0; }
    });

    const onVisibility = () => {
      if ( document.hidden &&  frame) { cancelAnimationFrame(frame); frame = 0; }
      if (!document.hidden && visible && !frame) frame = requestAnimationFrame(tick);
    };

    ro.observe(host);
    io.observe(host);
    document.addEventListener('visibilitychange', onVisibility);

    // Initial size + kick-off
    const b = host.getBoundingClientRect();
    resize(b.width, b.height);
    frame = requestAnimationFrame(tick);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);           // intentionally empty — live values read via propsRef

  const isLight = mode === 'light';
  const bg      = isLight ? '#eef1f6' : '#0a0a0a';

  return (
    <div
      ref={hostRef}
      className={`threeui-background predictive-arc predictive-arc--${mode}${className ? ` ${className}` : ''}`}
      data-mode={mode}
      style={{
        position:        'absolute',
        inset:           0,
        width:           '100%',
        height:          '100%',
        overflow:        'hidden',
        backgroundColor: bg,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset:    0,
          width:    '100%',
          height:   '100%',
          filter:   `hue-rotate(${hue}deg) saturate(${saturation})`,
        }}
      />
    </div>
  );
}
