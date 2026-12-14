import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Lapisan riak air ASCII di hero: simulasi gelombang dua buffer yang
 * digambar sebagai karakter monospace di canvas. Pointer bergerak
 * membuat riak mengikuti kecepatan, pointer down riak lebih besar.
 * Canvas tidak menerima event (pointer-events: none) — listener
 * dipasang pasif di section hero, jadi klik CTA/nav dan scroll
 * vertikal di HP tidak terganggu. Tidur total saat gelombang reda.
 */

const CHARS = '·.-~=+x*o';
const DAMPING = 0.96;
const WAVE_SPEED = 0.48; // koefisien rambat gelombang diskret
const MAX_ALPHA = 0.35;
const FONT_SIZE = 13;
const CELL_W = FONT_SIZE * 0.62; // lebar karakter monospace ~0.62em
const CELL_H = FONT_SIZE;
const EPSILON = 0.004; // di bawah ini gelombang dianggap reda

export default function AsciiWater() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let cur = new Float32Array(0);
    let prev = new Float32Array(0);
    let raf = 0;
    let running = false;
    let visible = true;
    let lastX = -1;
    let lastY = -1;
    let lastT = 0;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_SIZE}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = 'top';
      cols = Math.ceil(rect.width / CELL_W) + 1;
      rows = Math.ceil(rect.height / CELL_H) + 1;
      cur = new Float32Array(cols * rows);
      prev = new Float32Array(cols * rows);
    };

    /** Tambahkan gundukan gelombang (gaussian) di posisi piksel x,y. */
    const disturb = (x: number, y: number, radiusPx: number, strength: number) => {
      const cx = x / CELL_W;
      const cy = y / CELL_H;
      const r = Math.max(1, radiusPx / CELL_W);
      const x0 = Math.max(1, Math.floor(cx - r));
      const x1 = Math.min(cols - 2, Math.ceil(cx + r));
      const y0 = Math.max(1, Math.floor(cy - r));
      const y1 = Math.min(rows - 2, Math.ceil(cy + r));
      for (let j = y0; j <= y1; j++) {
        for (let i = x0; i <= x1; i++) {
          const dx = i - cx;
          const dy = (j - cy) * (CELL_H / CELL_W);
          const d2 = (dx * dx + dy * dy) / (r * r);
          if (d2 < 1) cur[j * cols + i] += strength * Math.exp(-d2 * 3);
        }
      }
      wake();
    };

    const step = () => {
      const c2 = WAVE_SPEED * WAVE_SPEED;
      let maxAbs = 0;
      for (let j = 1; j < rows - 1; j++) {
        const row = j * cols;
        for (let i = 1; i < cols - 1; i++) {
          const idx = row + i;
          const lap =
            cur[idx - 1] + cur[idx + 1] + cur[idx - cols] + cur[idx + cols] - 4 * cur[idx];
          const next = cur[idx] + (cur[idx] - prev[idx]) * DAMPING + c2 * lap;
          prev[idx] = next;
          const a = Math.abs(next);
          if (a > maxAbs) maxAbs = a;
        }
      }
      const swap = cur;
      cur = prev;
      prev = swap;
      return maxAbs;
    };

    const draw = () => {
      const rect = host.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const dark = document.documentElement.dataset.theme === 'dark';
      // Puncak gelombang hijau muda, lembah teal — mengikuti tema situs.
      const crest = dark ? '196, 231, 172' : '64, 145, 108';
      const trough = dark ? '110, 199, 186' : '10, 96, 84';
      for (let j = 0; j < rows; j++) {
        const row = j * cols;
        for (let i = 0; i < cols; i++) {
          const h = cur[row + i];
          const a = Math.abs(h);
          if (a < EPSILON) continue;
          const t = Math.min(1, a * 1.6);
          const ch = CHARS[Math.min(CHARS.length - 1, Math.floor(t * CHARS.length))];
          const alpha = Math.min(MAX_ALPHA, 0.06 + t * MAX_ALPHA);
          ctx.fillStyle = `rgba(${h >= 0 ? crest : trough}, ${alpha.toFixed(3)})`;
          ctx.fillText(ch, i * CELL_W, j * CELL_H);
        }
      }
    };

    const frame = () => {
      if (!visible) {
        running = false;
        return;
      }
      const maxAbs = step();
      draw();
      if (maxAbs < EPSILON) {
        // Gelombang reda: bersihkan dan tidur sampai riak berikutnya.
        const rect = host.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!running && visible) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    const localPos = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMove = (e: PointerEvent) => {
      const { x, y } = localPos(e);
      const now = performance.now();
      if (lastX >= 0) {
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);
        const dt = Math.max(1, now - lastT);
        const speed = dist / dt; // px per ms
        if (dist > 2) {
          // Kekuatan riak mengikuti kecepatan pointer, dibatasi wajar.
          const strength = Math.min(0.9, 0.12 + speed * 0.55);
          // Isi celah antar-event agar jejak riak tidak putus.
          const steps = Math.min(12, Math.ceil(dist / 14));
          for (let s = 1; s <= steps; s++) {
            disturb(lastX + (dx * s) / steps, lastY + (dy * s) / steps, 26, strength / steps ** 0.5);
          }
        }
      }
      lastX = x;
      lastY = y;
      lastT = now;
    };

    const onDown = (e: PointerEvent) => {
      const { x, y } = localPos(e);
      disturb(x, y, 64, 1.6);
      lastX = x;
      lastY = y;
      lastT = performance.now();
    };

    const onLeave = () => {
      lastX = -1;
      lastY = -1;
    };

    resize();
    // Riak pembuka lembut agar efeknya ketahuan tanpa menunggu pointer.
    const rect = host.getBoundingClientRect();
    disturb(rect.width * 0.72, rect.height * 0.34, 72, 1.1);

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) wake();
      },
      { threshold: 0 },
    );
    io.observe(host);

    // Pasif: tidak pernah memblokir scroll sentuh vertikal.
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerdown', onDown, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });
    host.addEventListener('pointercancel', onLeave, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointercancel', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__ascii" aria-hidden="true" />;
}
