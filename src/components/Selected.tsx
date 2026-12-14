import { useEffect, useRef, useState } from 'react';
import { finePointer, prefersReducedMotion } from '../lib/motion';
import { selectedProjects, zeerpModules, type Project } from '../data/content';
import Drawer from './Drawer';
import ProjectDrawer from './ProjectDrawer';

export default function Selected() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Project | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const state = useRef({ offset: 0, velocity: 0, paused: false, dragging: false, lastX: 0, moved: 0 });
  const zeerp = selectedProjects[0];
  // Tepat 5 karya Dribbble pilihan berdampingan zeerp = 6 slot Selected, tanpa sisa kosong.
  const strip = selectedProjects.slice(1);
  const reduced = prefersReducedMotion();

  // Strip drift: selalu bergerak pelan; wheel/drag menambah kecepatan yang
  // meluruh kembali ke drift (bukan nol). Loop infinite via kloning 3x.
  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const drift = () => Math.max(34, window.innerWidth * 0.031); // 3,1vw/dtk desktop, min 34px/s mobile
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = state.current;
      const setWidth = track.scrollWidth / 3;
      if (!st.paused && !st.dragging && !document.hidden) {
        st.velocity += (drift() - st.velocity) * Math.min(1, dt * 1.6);
        st.offset += st.velocity * dt;
      }
      if (setWidth > 0) {
        st.offset = ((st.offset % setWidth) + setWidth) % setWidth;
      }
      track.style.transform = `translate3d(${-st.offset}px, 0, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        state.current.velocity += e.deltaX * 2.2;
      }
    };
    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => { cancelAnimationFrame(raf); viewport.removeEventListener('wheel', onWheel); };
  }, [reduced]);

  useEffect(() => {
    state.current.paused = open || detail !== null;
  }, [open, detail]);

  const nudge = (dir: 1 | -1) => {
    state.current.velocity += dir * 520;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (reduced) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    state.current.dragging = true;
    state.current.lastX = e.clientX;
    state.current.moved = 0;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const st = state.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    st.lastX = e.clientX;
    st.moved += Math.abs(dx);
    st.offset -= dx;
    st.velocity = -dx * 22;
  };
  const endDrag = () => {
    state.current.dragging = false;
    if (!finePointer()) state.current.paused = open || detail !== null;
    window.setTimeout(() => { state.current.moved = 0; }, 80);
  };
  const guardClick = (fn: () => void) => () => {
    if (state.current.moved > 6) { state.current.moved = 0; return; }
    fn();
  };

  return (
    <section className="section" id="selected">
      <div className="section__head" data-reveal>
        <h2>Selected Work</h2>
        <p>
          Enam karya pilihan: studi kasus utama zeerp, sistem ERP produksi
          garmen untuk operasional harian, berdampingan lima eksplorasi
          UI/visual dari Figma &amp; Dribbble.
        </p>
      </div>

      <article
        className="case-card"
        data-reveal
        data-cursor="Lihat ERP-nya"
        data-cursor-color="#c4e7ac"
        data-preview-title="zeerp"
        data-preview-meta="Garment Production ERP"
        data-preview-tint="#c4e7ac"
        data-preview-image={zeerp.image}
        onClick={() => setOpen(true)}
        tabIndex={0}
        role="button"
        aria-label="Buka detail studi kasus zeerp"
        onKeyDown={(e) => e.key === 'Enter' && setOpen(true)}
      >
        <div className="case-card__meta">
          <span>{zeerp.client}</span>
          <span>{zeerp.year}</span>
        </div>
        <h3>zeerp</h3>
        <p className="case-card__sub">Garment Production Management ERP</p>
        <p>{zeerp.summary}</p>
        <ul className="chip-list">
          {zeerpModules.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        {zeerp.image && (
          <span className="case-card__visual">
            <img src={zeerp.image} alt="Dashboard zeerp" loading="lazy" />
          </span>
        )}
        <span className="case-card__more">Lihat alur studi kasus ↗</span>
      </article>

      <div className="strip-head" data-reveal>
        <h3 className="strip-head__title">Pilihan karya desain — Figma &amp; Dribbble</h3>
        <div className="strip-head__buttons">
          <button onClick={() => nudge(-1)} aria-label="Geser ke kiri">←</button>
          <button onClick={() => nudge(1)} aria-label="Geser ke kanan">→</button>
        </div>
      </div>

      <div
        className={`strip${reduced ? ' strip--static' : ''}`}
        ref={viewportRef}
        onMouseEnter={() => { if (finePointer()) state.current.paused = true; }}
        onMouseLeave={() => { state.current.paused = open || detail !== null; endDrag(); }}
        onFocus={() => { if (finePointer()) state.current.paused = true; }}
        onBlur={() => { state.current.paused = open || detail !== null; }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="strip__track" ref={trackRef}>
          {(reduced ? [0] : [0, 1, 2]).flatMap((copy) =>
            strip.map((p) => (
              <button
                key={`${copy}-${p.id}`}
                type="button"
                className="strip__col"
                onClick={guardClick(() => setDetail(p))}
                data-cursor="Lihat desainnya"
                data-cursor-color={p.tint}
                data-preview-title={p.title.split('—')[0].trim()}
                data-preview-meta={`${p.client} · ${p.category}`}
                data-preview-tint={p.tint}
                data-preview-image={p.image}
                aria-label={`Buka detail ${p.title}`}
                aria-hidden={copy > 0 || undefined}
                tabIndex={copy > 0 ? -1 : undefined}
              >
                <span className="strip__title">{p.title}</span>
                <span className="strip__client">{p.client} · {p.category}</span>
                <span className="strip__visual" data-visual style={{ background: p.tint }}>
                  {p.image ? (
                    <img src={p.image} alt={p.title} loading="lazy" />
                  ) : (
                    <span>{p.title.split('—')[0].trim()}</span>
                  )}
                </span>
                <span className="strip__summary">{p.summary}</span>
                <span className="strip__stack">{p.role} · {p.stack.join(' · ')}</span>
              </button>
            )),
          )}
        </div>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} label="Studi kasus zeerp">
        <p className="drawer__kicker">Studi Kasus — {zeerp.client}</p>
        <h3 className="drawer__title">zeerp</h3>
        <p className="drawer__sub">Garment Production Management ERP</p>
        {zeerp.image && <span className="drawer__visual"><img src={zeerp.image} alt="Dashboard zeerp" /></span>}

        <h4>Masalah</h4>
        <p>
          Data order, stok bahan, progres produksi, dan pengiriman tersebar di
          banyak rekap terpisah. Setiap departemen menghitung ulang angka yang
          sama, posisi barang sulit ditelusuri, dan titik macet baru ketahuan
          setelah terlambat.
        </p>

        <h4>Solusi</h4>
        <p>
          Satu sistem web terpusat yang mengikuti rantai aliran barang: order
          dan BOM menentukan kebutuhan bahan, gudang mencatat pergerakan stok
          per warna, cutting menghasilkan panel, produksi mencatat output per
          jam, QC memeriksa hasil, dan finished goods mengirim dengan surat
          jalan serta invoice. Hak akses dibedakan per peran departemen.
        </p>

        <h4>Modul Utama</h4>
        <ul className="chip-list">
          {zeerpModules.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>

        <h4>Teknologi</h4>
        <p>{zeerp.stack.join(' · ')}</p>

        <div className="drawer__actions">
          <a className="btn btn--primary" href={zeerp.link} target="_blank" rel="noreferrer">
            Kunjungi zeerp ↗
          </a>
          <a
            className="btn btn--ghost"
            href="https://wa.me/6282324164965"
            target="_blank"
            rel="noreferrer"
          >
            Diskusi proyek serupa
          </a>
        </div>
      </Drawer>
      <ProjectDrawer project={detail} onClose={() => setDetail(null)} />
    </section>
  );
}
