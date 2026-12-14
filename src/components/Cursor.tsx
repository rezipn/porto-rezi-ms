import { useEffect, useRef } from 'react';
import { finePointer, prefersReducedMotion } from '../lib/motion';

interface Point { x: number; y: number; color: string; width: number; born: number; }

/**
 * Cursor custom + ribbon elastis canvas (desktop pointer halus saja).
 * Titik mengikuti pointer dengan spring lag + overshoot ringan. Jejak pita
 * tapered: tebal (~20px) saat lambat, menipis saat cepat, meluruh ~1,1 dtk.
 * Tiap segmen menyimpan warnanya sendiri (banding antar-section/tema).
 * Cursor native tetap terlihat. rAF berhenti saat idle.
 */
export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!finePointer() || prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!canvas || !dot || !label) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    let tx = -100, ty = -100, x = -100, y = -100, vx = 0, vy = 0;
    let points: Point[] = [];
    let raf = 0, running = false;
    let currentColor = '#c4e7ac';

    const colorFor = (el: HTMLElement | null): string => {
      const dark = document.documentElement.dataset.theme === 'dark';
      if (el?.closest('.menu-overlay')) return '#3b2d6b';
      if (el?.closest('#archive, #published')) return dark ? '#c4e7ac' : '#7fb069';
      return dark ? '#c4e7ac' : '#0a4a3f';
    };

    const loop = (now: number) => {
      vx = (vx + (tx - x) * 0.16) * 0.72;
      vy = (vy + (ty - y) * 0.16) * 0.72;
      x += vx; y += vy;
      const speed = Math.hypot(vx, vy);
      const rot = Math.max(-8, Math.min(8, vx * 0.35));
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot}deg)`;

      const head = points[points.length - 1];
      if (!head || Math.hypot(x - head.x, y - head.y) > 4) {
        const width = Math.max(3, Math.min(16, 16 - speed * 0.42));
        points.push({ x, y, color: currentColor, width, born: now });
        if (points.length > 90) points.shift();
      }
      points = points.filter((p) => now - p.born < 1000);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        const age = (now - b.born) / 1000;
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = Math.max(0, 0.85 * (1 - age));
        ctx.lineWidth = b.width * (1 - age * 0.75);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      if (Math.hypot(tx - x, ty - y) < 0.4 && speed < 0.4 && points.length === 0) {
        running = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      const el = e.target as HTMLElement;
      currentColor = colorFor(el);
      const target = el.closest<HTMLElement>('[data-cursor], a, button');
      const text = target?.dataset.cursor ?? '';
      dot.classList.toggle('cursor--big', Boolean(target));
      dot.classList.toggle('cursor--label', Boolean(text));
      if (label.textContent !== text) label.textContent = text;
      const tint = target?.dataset.cursorColor;
      dot.style.background = tint ?? '';
      if (!running) { running = true; raf = requestAnimationFrame(loop); }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cursor-ribbon" aria-hidden="true" />
      <div ref={dotRef} className="cursor" aria-hidden="true">
        <span ref={labelRef} />
      </div>
    </>
  );
}
