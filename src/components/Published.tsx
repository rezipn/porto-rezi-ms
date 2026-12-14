import { useState } from 'react';
import { notes, type Note } from '../data/content';
import Drawer from './Drawer';

const noteImages: Record<string, string> = {
  'excel-ke-web': 'projects/zeerp-dashboard.webp',
  'arsitektur-garmen': 'projects/zeerp-style-bom.webp',
  'pelaporan-real-time': 'projects/zeerp-waktu-proses.webp',
  'produksi-per-jam': 'projects/zeerp-dashboard-produksi.webp',
};

export default function Published() {
  const [active, setActive] = useState<Note | null>(null);
  const [featured, ...rest] = notes;

  return (
    <section className="section published" id="published">
      <div className="published__head" data-reveal>
        <div>
          <p className="published__eyebrow">Published / Case Notes</p>
          <h2>
            Catatan kasus
            <span>paling relevan.</span>
          </h2>
        </div>
        <button
          className="published__all"
          data-cursor="Baca yuk"
          onClick={() => setActive(featured)}
        >
          Semua catatan
        </button>
      </div>

      <div className="published__grid">
        <button
          className="published__featured"
          data-reveal
          data-cursor="Baca yuk"
          onClick={() => setActive(featured)}
        >
          <span className="published__featured-visual">
            <img src={noteImages[featured.id]} alt="" loading="lazy" />
          </span>
          <span className="published__featured-body">
            <span className="published__cat">
              {featured.category} · {featured.year}
            </span>
            <span className="published__featured-title">{featured.title}</span>
            <span className="published__featured-summary">{featured.summary}</span>
            <span className="published__read">Baca catatannya ↗</span>
          </span>
        </button>

        <div className="published__list">
          {rest.map((n) => (
            <button
              key={n.id}
              className="published__row"
              data-reveal
              data-cursor="Baca yuk"
              onClick={() => setActive(n)}
            >
              <span className="published__thumb">
                <img src={noteImages[n.id]} alt="" loading="lazy" />
              </span>
              <span className="published__row-main">
                <span className="published__cat">
                  {n.category} · {n.year}
                </span>
                <span className="published__row-title">{n.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Drawer
        open={active !== null}
        onClose={() => setActive(null)}
        label={active?.title ?? 'Catatan'}
      >
        {active && (
          <article className="reader">
            <p className="drawer__kicker">
              {active.category} · {active.year}
            </p>
            <h3 className="drawer__title reader__title">{active.title}</h3>
            <p className="reader__summary">{active.summary}</p>
            {active.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </article>
        )}
      </Drawer>
    </section>
  );
}
