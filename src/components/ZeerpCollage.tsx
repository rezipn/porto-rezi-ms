import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const shots = [
  { src: 'projects/zeerp-dashboard-produksi.webp', caption: 'Dashboard Produksi', cls: 'zc--dominant', speed: 0.04 },
  { src: 'projects/zeerp-sidebar.webp', caption: 'Menu Operasional', cls: 'zc--sidebar', speed: -0.07 },
  { src: 'projects/zeerp-dashboard.webp', caption: 'Dashboard', cls: 'zc--dashboard', speed: -0.03 },
  { src: 'projects/zeerp-waktu-proses.webp', caption: 'Waktu Proses', cls: 'zc--waktu', speed: 0.06 },
  { src: 'projects/zeerp-style-bom.webp', caption: 'Style & BOM', cls: 'zc--bom', speed: -0.05 },
  { src: 'projects/zeerp-smv.webp', caption: 'SMV', cls: 'zc--smv', speed: 0.05 },
  { src: 'projects/zeerp-traceability.webp', caption: 'Traceability', cls: 'zc--trace', speed: -0.04 },
];

/** Kolase editorial asimetris zeerp: reveal reversible + parallax beda kecepatan. */
export default function ZeerpCollage({ compact = false }: { compact?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('.zc'));
    if (prefersReducedMotion()) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-in', e.isIntersecting)),
      { threshold: 0.18 },
    );
    items.forEach((el) => io.observe(el));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = window.innerHeight / 2;
        items.forEach((el) => {
          const r = el.getBoundingClientRect();
          const delta = (r.top + r.height / 2 - mid) * Number(el.dataset.speed || 0);
          el.style.setProperty('--par', `${delta.toFixed(1)}px`);
        });
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className={`zeerp-collage${compact ? ' zeerp-collage--compact' : ''}`}>
      {shots.map((s, i) => (
        <figure
          key={s.src}
          className={`zc ${s.cls}`}
          data-speed={s.speed}
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <span className="zc__frame">
            <img src={s.src} alt={`zeerp — ${s.caption}`} loading="lazy" />
            <figcaption>{s.caption}</figcaption>
          </span>
        </figure>
      ))}
    </div>
  );
}
