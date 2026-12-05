'use client';

import { useEffect, useRef } from 'react';

export interface DotPortraitProps {
  src: string;
  pitch?: number;
  dotRadius?: number;
  speed?: number;
  size?: number;
  className?: string;
}

interface PortraitGrid {
  cols: number;
  rows: number;
  ox: number;
  oy: number;
  cx: number;
  cy: number;
  R: number;
  pitch: number;
  lum: Float32Array;
  colR: Uint8Array;
  colG: Uint8Array;
  colB: Uint8Array;
  mask: Uint8Array;
  conf: Float32Array;
}

// ── HSV background detection ─────────────────────────────────────────────

function rgb2hsv(r: number, g: number, b: number) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;

  const s = max < 1e-6 ? 0 : d / max;
  const v = max;

  let h = 0;

  if (d > 1e-6) {
    if (max === r) {
      h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    } else if (max === g) {
      h = ((b - r) / d + 2) / 6;
    } else {
      h = ((r - g) / d + 4) / 6;
    }
  }

  return { h: h * 360, s, v };
}

function isVividOrange(r255: number, g255: number, b255: number): boolean {
  const { h, s, v } = rgb2hsv(r255 / 255, g255 / 255, b255 / 255);
  return h >= 18 && h <= 48 && s > 0.72 && v > 0.58;
}

function isBgColor(r255: number, g255: number, b255: number, a255: number): boolean {
  if (a255 < 20) return true;

  const r = r255 / 255;
  const g = g255 / 255;
  const b = b255 / 255;

  const { h, s, v } = rgb2hsv(r, g, b);

  // Vivid orange/amber studio cutout background (strict saturation so warm skin tones stay intact)
  if (h >= 15 && h <= 52 && s > 0.65 && v > 0.52) return true;

  // White/near-white sticker border and halo
  if (r > 0.80 && g > 0.80 && b > 0.80 && s < 0.22) return true;

  return false;
}

function isOrangeWhiteHalo(r255: number, g255: number, b255: number): boolean {
  const r = r255 / 255;
  const g = g255 / 255;
  const b = b255 / 255;
  const { h, s, v } = rgb2hsv(r, g, b);
  return h >= 15 && h <= 52 && v > 0.72 && s >= 0.18 && s <= 0.72 && r > 0.75;
}

/**
 * Flood-fills background pixels from the outer perimeter and any isolated
 * vivid-orange backdrop regions, then trims 2px of the anti-aliased seam.
 */
function buildBgMask(data: Uint8ClampedArray, W: number, H: number): Uint8Array {
  const bg = new Uint8Array(W * H);
  const queue = new Int32Array(W * H);
  let head = 0;
  let tail = 0;

  const trySeed = (x: number, y: number) => {
    const idx = y * W + x;
    if (bg[idx] === 1) return;
    const p = idx * 4;
    if (isBgColor(data[p] ?? 0, data[p + 1] ?? 0, data[p + 2] ?? 0, data[p + 3] ?? 0)) {
      bg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < W; x++) {
    trySeed(x, 0);
    trySeed(x, H - 1);
  }
  for (let y = 1; y < H - 1; y++) {
    trySeed(0, y);
    trySeed(W - 1, y);
  }

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = y * W + x;
      if (bg[idx] === 1) continue;
      const p = idx * 4;
      if (isVividOrange(data[p] ?? 0, data[p + 1] ?? 0, data[p + 2] ?? 0)) {
        bg[idx] = 1;
        queue[tail++] = idx;
      }
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % W;
    const y = (idx - x) / W;

    if (x > 0) trySeed(x - 1, y);
    if (x + 1 < W) trySeed(x + 1, y);
    if (y > 0) trySeed(x, y - 1);
    if (y + 1 < H) trySeed(x, y + 1);
  }

  for (let pass = 0; pass < 2; pass++) {
    const next = new Uint8Array(bg);
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const idx = y * W + x;
        if (bg[idx] === 1) continue;
        if (
          bg[idx - 1] === 1 ||
          bg[idx + 1] === 1 ||
          bg[idx - W] === 1 ||
          bg[idx + W] === 1
        ) {
          const p = idx * 4;
          if (isOrangeWhiteHalo(data[p] ?? 0, data[p + 1] ?? 0, data[p + 2] ?? 0)) {
            next[idx] = 1;
          }
        }
      }
    }
    bg.set(next);
  }

  // Trim any tiny lower-left cutout rock/ground smudge adjacent to the white ring
  for (let y = Math.floor(H * 0.65); y < Math.floor(H * 0.82); y++) {
    for (let x = 0; x < Math.floor(W * 0.22); x++) {
      const idx = y * W + x;
      if (bg[idx] === 1) continue;
      const p = idx * 4;
      const r = (data[p] ?? 0) / 255;
      const g = (data[p + 1] ?? 0) / 255;
      const b = (data[p + 2] ?? 0) / 255;
      const { s, v } = rgb2hsv(r, g, b);
      if (v > 0.45 && s < 0.45) {
        bg[idx] = 1;
      }
    }
  }

  return bg;
}

/**
 * Keeps only the largest 8-connected foreground component so stray sticker-cutout
 * debris near the rim is discarded.
 */
function keepLargestComponent(mask: Uint8Array, lum: Float32Array, cols: number, rows: number) {
  const total = cols * rows;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let bestStart = -1;
  let bestSize = 0;

  const components: number[][] = [];

  for (let i = 0; i < total; i++) {
    if (mask[i] !== 1 || visited[i] === 1) continue;
    const comp: number[] = [];
    let head = 0;
    let tail = 0;
    visited[i] = 1;
    queue[tail++] = i;

    while (head < tail) {
      const idx = queue[head++];
      comp.push(idx);
      const r = (idx / cols) | 0;
      const c = idx % cols;

      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
          const nIdx = nr * cols + nc;
          if (mask[nIdx] === 1 && visited[nIdx] === 0) {
            visited[nIdx] = 1;
            queue[tail++] = nIdx;
          }
        }
      }
    }

    if (comp.length > bestSize) {
      bestSize = comp.length;
      bestStart = components.length;
    }
    components.push(comp);
  }

  if (bestStart === -1) return;

  mask.fill(0);
  for (const idx of components[bestStart]) {
    mask[idx] = 1;
  }
  for (let i = 0; i < total; i++) {
    if (mask[i] === 0) lum[i] = -1;
  }
}

/**
 * Balances dark shadows vs sunlit highlights using percentile stretch +
 * local detail boost, and lifts cell RGB colors proportionally for hover mode.
 */
function enhancePortraitLuminanceAndColor(
  rawLum: Float32Array,
  colR: Uint8Array,
  colG: Uint8Array,
  colB: Uint8Array,
  mask: Uint8Array,
  cols: number,
  rows: number
) {
  const values: number[] = [];
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 1 && rawLum[i] >= 0) values.push(rawLum[i]);
  }
  if (values.length === 0) return;

  values.sort((a, b) => a - b);
  const p05 = values[Math.floor(values.length * 0.05)] ?? 0;
  const p95 = values[Math.floor(values.length * 0.95)] ?? 1;
  const span = Math.max(0.08, p95 - p05);

  const localMean = new Float32Array(rawLum.length);
  const R = 5;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const idx = row * cols + col;
      if (mask[idx] !== 1) continue;
      let sum = 0;
      let cnt = 0;
      for (let dy = -R; dy <= R; dy++) {
        const nr = row + dy;
        if (nr < 0 || nr >= rows) continue;
        for (let dx = -R; dx <= R; dx++) {
          const nc = col + dx;
          if (nc < 0 || nc >= cols) continue;
          const nIdx = nr * cols + nc;
          if (mask[nIdx] === 1 && rawLum[nIdx] >= 0) {
            sum += rawLum[nIdx];
            cnt++;
          }
        }
      }
      localMean[idx] = cnt > 0 ? sum / cnt : rawLum[idx];
    }
  }

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] !== 1 || rawLum[i] < 0) continue;
    const origLum = Math.max(0.06, rawLum[i]);
    const norm = Math.min(1, Math.max(0, (rawLum[i] - p05) / span));
    const lifted = Math.pow(norm, 0.56) * 0.72 + 0.20;
    const detail = (rawLum[i] - localMean[i]) * 1.45;
    const targetLum = Math.min(0.98, Math.max(0.16, lifted + detail));
    rawLum[i] = targetLum;

    // Gentle shadow color recovery so colored dots (skin, red shirt) stay rich on hover
    const gain = Math.min(2.4, Math.max(1.0, (targetLum * 0.85) / origLum));
    colR[i] = Math.min(255, Math.round(colR[i] * gain));
    colG[i] = Math.min(255, Math.round(colG[i] * gain));
    colB[i] = Math.min(255, Math.round(colB[i] * gain));
  }
}

// ── Grid construction ─────────────────────────────────────────────────────

function buildPortraitGrid(
  data: Uint8ClampedArray,
  bgMask: Uint8Array,
  W: number,
  H: number,
  scaleX: number,
  scaleY: number,
  size: number,
  pitch: number
): PortraitGrid {
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2 - 6;

  const cols = Math.ceil(size / pitch) + 2;
  const rows = Math.ceil(size / pitch) + 2;

  const ox = (size - (cols - 1) * pitch) / 2;
  const oy = (size - (rows - 1) * pitch) / 2;

  const lum = new Float32Array(cols * rows);
  const colR = new Uint8Array(cols * rows);
  const colG = new Uint8Array(cols * rows);
  const colB = new Uint8Array(cols * rows);
  const mask = new Uint8Array(cols * rows);
  lum.fill(-1);

  const K = 2; // 5x5 sampling kernel
  const totalSamples = (2 * K + 1) * (2 * K + 1);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;

      const displayX = ox + col * pitch;
      const displayY = oy + row * pitch;

      const gdx = displayX - cx;
      const gdy = displayY - cy;

      if (gdx * gdx + gdy * gdy > R * R) {
        continue;
      }

      const gx = Math.round(displayX * scaleX);
      const gy = Math.round(displayY * scaleY);

      let lumSum = 0;
      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let cnt = 0;

      for (let ky = -K; ky <= K; ky++) {
        for (let kx = -K; kx <= K; kx++) {
          const px = Math.max(0, Math.min(W - 1, gx + kx));
          const py = Math.max(0, Math.min(H - 1, gy + ky));

          const pIdx = py * W + px;
          if (bgMask[pIdx] === 1) continue;

          const i = pIdx * 4;
          const rr = data[i] ?? 0;
          const gg = data[i + 1] ?? 0;
          const bb = data[i + 2] ?? 0;

          const pixelLum = 0.2126 * (rr / 255) + 0.7152 * (gg / 255) + 0.0722 * (bb / 255);
          lumSum += pixelLum;
          rSum += rr;
          gSum += gg;
          bSum += bb;
          cnt++;
        }
      }

      if (cnt > 0) {
        lum[index] = lumSum / cnt;
        colR[index] = Math.round(rSum / cnt);
        colG[index] = Math.round(gSum / cnt);
        colB[index] = Math.round(bSum / cnt);
        if (cnt >= totalSamples * 0.25) {
          mask[index] = 1;
        }
      }
    }
  }

  keepLargestComponent(mask, lum, cols, rows);
  stabilizeMask(mask, lum, colR, colG, colB, cols, rows, ox, oy, cx, cy, R, pitch);
  enhancePortraitLuminanceAndColor(lum, colR, colG, colB, mask, cols, rows);
  const conf = computeConfidence(mask, cols, rows);
  applyFloor(lum, mask, conf);

  return { cols, rows, ox, oy, cx, cy, R, pitch, lum, colR, colG, colB, mask, conf };
}

function stabilizeMask(
  maskIn: Uint8Array,
  lum: Float32Array,
  colR: Uint8Array,
  colG: Uint8Array,
  colB: Uint8Array,
  cols: number,
  rows: number,
  ox: number,
  oy: number,
  cx: number,
  cy: number,
  R: number,
  pitch: number
) {
  let mask = maskIn;

  for (let pass = 0; pass < 2; pass++) {
    const next = new Uint8Array(mask);

    for (let row = 1; row < rows - 1; row++) {
      for (let col = 1; col < cols - 1; col++) {
        const index = row * cols + col;
        if (mask[index] === 1) continue;

        const x = ox + col * pitch;
        const y = oy + row * pitch;
        const dx = x - cx;
        const dy = y - cy;
        if (dx * dx + dy * dy > R * R) continue;

        let neighbors = 0;
        let nr = 0;
        let ng = 0;
        let nb = 0;
        for (let dy2 = -1; dy2 <= 1; dy2++) {
          for (let dx2 = -1; dx2 <= 1; dx2++) {
            if (dx2 === 0 && dy2 === 0) continue;
            const nIdx = (row + dy2) * cols + (col + dx2);
            if (mask[nIdx] === 1) {
              neighbors++;
              nr += colR[nIdx];
              ng += colG[nIdx];
              nb += colB[nIdx];
            }
          }
        }

        if (neighbors >= 4) {
          next[index] = 1;
          if (lum[index] < 0) lum[index] = 0.08;
          if (colR[index] === 0 && colG[index] === 0 && colB[index] === 0) {
            colR[index] = Math.round(nr / neighbors);
            colG[index] = Math.round(ng / neighbors);
            colB[index] = Math.round(nb / neighbors);
          }
        }
      }
    }

    mask = next;
  }

  const closed = new Uint8Array(mask);
  for (let row = 1; row < rows - 1; row++) {
    for (let col = 1; col < cols - 1; col++) {
      const index = row * cols + col;
      if (mask[index] === 1) continue;

      let neighbors = 0;
      for (let dy2 = -1; dy2 <= 1; dy2++) {
        for (let dx2 = -1; dx2 <= 1; dx2++) {
          if (dx2 === 0 && dy2 === 0) continue;
          if (mask[(row + dy2) * cols + (col + dx2)] === 1) neighbors++;
        }
      }

      if (neighbors >= 6) {
        closed[index] = 1;
        if (lum[index] <= 0) lum[index] = 0.08;
      }
    }
  }

  maskIn.set(closed);
}

function computeConfidence(mask: Uint8Array, cols: number, rows: number): Float32Array {
  const conf = new Float32Array(cols * rows);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;
      if (mask[index] !== 1) continue;

      let neighbors = 0;
      let total = 0;

      for (let dy2 = -1; dy2 <= 1; dy2++) {
        for (let dx2 = -1; dx2 <= 1; dx2++) {
          if (dx2 === 0 && dy2 === 0) continue;

          const r = row + dy2;
          const c = col + dx2;
          if (r < 0 || r >= rows || c < 0 || c >= cols) continue;

          total++;
          if (mask[r * cols + c] === 1) neighbors++;
        }
      }

      const ratio = total > 0 ? neighbors / total : 1;
      conf[index] = 0.65 + 0.35 * ratio;
    }
  }

  return conf;
}

function applyFloor(lum: Float32Array, mask: Uint8Array, conf: Float32Array) {
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] !== 1) continue;

    const current = lum[i];
    if (current < 0) continue;

    const floor = 0.16 * conf[i];
    if (current < floor) lum[i] = floor;
  }
}

// ── Component ──────────────────────────────────────────────────────────

export function DotPortrait({
  src,
  pitch = 4,
  dotRadius = 1.45,
  speed = 1,
  size = 480,
  className = '',
}: DotPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<PortraitGrid | null>(null);
  const hoveredRef = useRef(false);

  const paramsRef = useRef({ dotRadius, speed });

  useEffect(() => {
    paramsRef.current.dotRadius = dotRadius;
    paramsRef.current.speed = speed;
  }, [dotRadius, speed]);

  useEffect(() => {
    let cancelled = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;

      const W = size * 2;
      const H = size * 2;

      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;

      const oc = off.getContext('2d', { willReadFrequently: true });
      if (!oc) return;

      // 1.12x zoom shifted slightly right keeps the subject centered and drops rim debris
      const zoom = 1.12;
      const iA = img.naturalWidth / img.naturalHeight;
      const cA = W / H;

      let sw: number, sh: number, sx: number, sy: number;

      if (iA >= cA) {
        sh = Math.round(H * zoom);
        sw = Math.round(sh * iA);
      } else {
        sw = Math.round(W * zoom);
        sh = Math.round(sw / iA);
      }
      sx = Math.round((W - sw) * 0.55);
      sy = Math.round((H - sh) * 0.48);

      oc.drawImage(img, sx, sy, sw, sh);

      const { data } = oc.getImageData(0, 0, W, H);
      const bgMask = buildBgMask(data, W, H);

      const scaleX = W / size;
      const scaleY = H / size;

      const grid = buildPortraitGrid(data, bgMask, W, H, scaleX, scaleY, size, pitch);

      if (!cancelled) {
        gridRef.current = grid;
      }
    };

    img.onerror = () => {
      // Leave gridRef as-is (or null) — renders empty medallion frame.
    };

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    img.src = src.startsWith('/') && basePath ? `${basePath}${src}` : src;

    return () => {
      cancelled = true;
    };
  }, [src, size, pitch]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const R = size / 2 - 6;

    let time = 0;
    let colorMix = 0;
    let frame = 0;

    function render() {
      const targetMix = hoveredRef.current ? 1 : 0;
      colorMix += (targetMix - colorMix) * 0.1;

      ctx!.clearRect(0, 0, size, size);

      ctx!.fillStyle = '#0c0c0c';
      ctx!.beginPath();
      ctx!.arc(cx, cy, size / 2, 0, Math.PI * 2);
      ctx!.fill();

      const grid = gridRef.current;

      if (grid) {
        const { cols, rows, ox, oy, cx: gcx, cy: gcy, R: gR, pitch: gPitch, lum, colR, colG, colB, mask, conf } = grid;
        const { dotRadius: dr, speed: sp } = paramsRef.current;

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const index = row * cols + col;

            const l = lum[index];
            const m = mask[index];
            const c = conf[index];

            if (m !== 1) continue;
            if (l <= 0) continue;

            const x = ox + col * gPitch;
            const y = oy + row * gPitch;
            const dx = x - gcx;
            const dy = y - gcy;
            const d = Math.sqrt(dx * dx + dy * dy);

            if (d > gR) continue;

            const ripple = 1 + Math.sin(d * 0.04 - time * 1.4) * 0.03;

            const effectiveLum = Math.max(0.16 * c, l);

            // Slightly fuller dots when hovered in color for vivid color richness
            const maxR = gPitch * (0.44 + 0.06 * colorMix);
            const r = Math.min(
              maxR,
              Math.max(0.55, (dr + 0.25 * colorMix) * (effectiveLum + 0.18 * colorMix * (1 - effectiveLum)) * ripple)
            );

            const vig = d > gR * 0.88 ? (gR - d) / (gR * 0.12) : 1;

            const alpha = Math.min(1, (effectiveLum * 1.15 + 0.25 * colorMix) * vig * c);
            if (alpha < 0.04) continue;

            if (colorMix > 0.01) {
              const rr = Math.round(237 + (colR[index] - 237) * colorMix);
              const gg = Math.round(237 + (colG[index] - 237) * colorMix);
              const bb = Math.round(237 + (colB[index] - 237) * colorMix);
              ctx!.fillStyle = `rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`;
            } else {
              ctx!.fillStyle = `rgba(237,237,237,${alpha.toFixed(3)})`;
            }

            ctx!.beginPath();
            ctx!.arc(x, y, r, 0, Math.PI * 2);
            ctx!.fill();
          }
        }

        time += 0.016 * sp;
      } else {
        time += 0.016;
      }

      ctx!.strokeStyle = colorMix > 0.05
        ? `rgba(255,255,255,${(0.08 + 0.12 * colorMix).toFixed(3)})`
        : 'rgba(255,255,255,0.08)';
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R, 0, Math.PI * 2);
      ctx!.stroke();

      frame = requestAnimationFrame(render);
    }

    frame = requestAnimationFrame(render);

    return () => {
      if (frame) cancelAnimationFrame(frame);
    };
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className={className}
      style={{ width: '100%', maxWidth: size, aspectRatio: '1 / 1', display: 'block', cursor: 'pointer' }}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      aria-label="Animated dot-matrix portrait of Sahej Bhatia — hover for color"
    />
  );
}
