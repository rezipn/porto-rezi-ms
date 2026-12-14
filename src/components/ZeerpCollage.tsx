import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

type Cell =
  | { kind: 'shot'; src: string; caption: string; cls: string }
  | { kind: 'accent'; cls: string }
  | { kind: 'kpi'; cls: string }
  | { kind: 'chart'; cls: string }
  | { kind: 'chips'; cls: string };

const cells: Cell[] = [
  { kind: 'shot', src: 'projects/zeerp-dashboard-produksi.webp', caption: 'Dashboard Produksi', cls: 'zb--wide' },
  { kind: 'kpi', cls: 'zb--kpi' },
  { kind: 'shot', src: 'projects/zeerp-sidebar.webp', caption: 'Menu Operasional', cls: 'zb--tall' },
  { kind: 'accent', cls: 'zb--accent' },
  { kind: 'shot', src: 'projects/zeerp-style-bom.webp', caption: 'Style & BOM', cls: 'zb--bom' },
  { kind: 'chart', cls: 'zb--chart' },
  { kind: 'chips', cls: 'zb--chips' },
  { kind: 'shot', src: 'projects/zeerp-traceability.webp', caption: 'Traceability', cls: 'zb--trace' },
];

const bars = [38, 62, 48, 80, 58, 92, 70];

/** Bento grid gelap zeerp: mozaik sel screenshot + widget mini, reveal reversible stagger. */
export default function ZeerpCollage({ compact = false }: { compact?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('.zb'));
    if (prefersReducedMotion()) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-in', e.isIntersecting)),
      { threshold: 0.15 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`zeerp-bento${compact ? ' zeerp-bento--compact' : ''}`}>
      {cells.map((c, i) => (
        <div key={i} className={`zb ${c.cls}`} style={{ transitionDelay: `${i * 80}ms` }}>
          {c.kind === 'shot' && (
            <figure className="zb__shot">
              <img src={c.src} alt={`zeerp — ${c.caption}`} loading="lazy" />
              <figcaption>{c.caption}</figcaption>
            </figure>
          )}
          {c.kind === 'accent' && (
            <div className="zb__accent">
              <p>Satu sistem untuk seluruh lantai produksi.</p>
              <span aria-hidden="true">↗</span>
            </div>
          )}
          {c.kind === 'kpi' && (
            <div className="zb__widget">
              <small>Order aktif</small>
              <strong>19</strong>
              <span>belum selesai</span>
            </div>
          )}
          {c.kind === 'chart' && (
            <div className="zb__widget">
              <small>Produksi per jam</small>
              <div className="zb__bars" aria-hidden="true">
                {bars.map((h, j) => (
                  <i key={j} style={{ height: `${h}%` }} />
                ))}
              </div>
              <span>Efisiensi line terpantau</span>
            </div>
          )}
          {c.kind === 'chips' && (
            <div className="zb__widget">
              <small>Modul</small>
              <div className="zb__chips">
                {['Order', 'BOM', 'Cutting', 'QC', 'Gudang FG', 'Invoice'].map((m) => (
                  <em key={m}>{m}</em>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
