import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { finePointer, prefersReducedMotion } from '../lib/motion';
import gsap from 'gsap';
import { projects, type Category, type Project } from '../data/content';
import ProjectDrawer from './ProjectDrawer';

const FILTERS: Array<'Semua' | Category> = [
  'Semua',
  'Web App & ERP',
  'Dashboard & Data',
  'UI & Visual',
];

export default function Archive() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Semua');
  const [detail, setDetail] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hoverIdx, setHoverIdx] = useState(0); // baris pertama aktif default
  const [gridHover, setGridHover] = useState(false);
  const showPreview = finePointer() && !prefersReducedMotion();
  const visible = projects.filter((p) => filter === 'Semua' || p.category === filter);

  // Reveal kartu ditangani ScrollTrigger reversible di App (pelan,
  // hilang saat scroll ke atas, muncul lagi saat scroll ke bawah).
  // Setiap filter berubah, minta App membuat ulang trigger kartunya.
  const firstFilter = useRef(true);
  useLayoutEffect(() => {
    if (firstFilter.current) { firstFilter.current = false; return; }
    window.dispatchEvent(new CustomEvent('porto:archive-filter'));
  }, [filter]);

  // Preview fixed kanan ~390px; y mengikuti pointer via gsap.quickTo
  // (0,6 dtk power3), isi crossfade antar proyek (desktop saja).
  const quickY = useRef<((v: number) => void) | null>(null);
  useEffect(() => {
    if (!showPreview || !previewRef.current) return;
    gsap.set(previewRef.current, { y: window.innerHeight / 2 - 215 });
    quickY.current = gsap.quickTo(previewRef.current, 'y', {
      duration: 0.6, ease: 'power3.out',
    });
  }, [showPreview]);

  return (
    <section className="section" id="archive">
      <div className="section__head" data-reveal>
        <h2>The Ongoing Record</h2>
        <p>
          {projects.length} karya nyata: web app &amp; ERP yang saya bangun,
          dashboard data, serta eksplorasi UI/visual dari Figma &amp; Dribbble.
        </p>
      </div>

      <div className="filters" data-reveal role="tablist" aria-label="Filter kategori proyek">
        {FILTERS.map((f) => {
          const count = f === 'Semua' ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`filters__btn${filter === f ? ' is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f} <sup>({count})</sup>
            </button>
          );
        })}
      </div>

      <div
        className="project-grid"
        ref={gridRef}
        onMouseMove={(e) => {
          const y = Math.max(90, Math.min(window.innerHeight - 520, e.clientY - 215));
          quickY.current?.(y);
        }}
        onMouseEnter={() => setGridHover(true)}
        onMouseLeave={() => setGridHover(false)}
      >
        {visible.map((p, i) => {
          // Baris terakhir direntangkan agar grid 3 kolom tidak menyisakan slot kosong menggantung.
          const remainder = visible.length % 3;
          const isLast = i === visible.length - 1;
          const spanClass =
            isLast && remainder === 1
              ? ' project-card--span3'
              : isLast && remainder === 2
                ? ' project-card--span2'
                : '';
          return (
            <button
              key={p.id}
              type="button"
              className={`project-card${spanClass}`}
              data-reveal
              onClick={() => setDetail(p)}
              onMouseEnter={() => setHoverIdx(i)}
              data-cursor={p.link?.includes('dribbble') ? 'Lihat desainnya' : 'Lihat proyeknya'}
              data-cursor-color={p.tint}
              aria-label={`Buka detail ${p.title}`}
            >
              <span className="project-card__visual" style={{ background: p.tint }}>
                {p.image ? (
                  <img src={p.image} alt={p.title} loading="lazy" />
                ) : (
                  <span>{p.title.split('—')[0].trim()}</span>
                )}
              </span>
              <span className="project-card__meta">
                {p.year} · {p.category}
              </span>
              <span className="project-card__title">{p.title}</span>
              <span className="project-card__client">{p.client}</span>
              <span className="project-card__summary">{p.summary}</span>
              <span className="project-card__stack">
                {p.role} · {p.stack.join(' · ')}
              </span>
            </button>
          );
        })}
      </div>

      {showPreview && (
        <div
          ref={previewRef}
          className={`archive-preview${gridHover ? ' is-on' : ''}`}
          aria-hidden="true"
        >
          {visible.map((p, i) => (
            <div
              key={p.id}
              className={`archive-preview__frame${i === hoverIdx ? ' is-active' : ''}`}
              style={{ background: p.tint }}
            >
              {p.image ? (
                <img src={p.image} alt="" loading="lazy" />
              ) : (
                <>
                  <span>{p.title.split('—')[0].trim()}</span>
                  <small>{p.category}</small>
                </>
              )}
            </div>
          ))}
        </div>
      )}
      <ProjectDrawer project={detail} onClose={() => setDetail(null)} />
    </section>
  );
}
