import { navigateTo } from '../lib/motion';
import AsciiWater from './AsciiWater';

export default function Hero() {
  const go = (id: string) => navigateTo(id);

  return (
    <section className="hero" id="top">
      <div className="hero__ambient" aria-hidden="true" />
      <AsciiWater />
      <p className="hero__kicker hero-in">Portofolio — Semarang, Indonesia</p>
      <h1 className="hero__title">
        <span className="hero-in">Rezi Palifta</span>
        <span className="hero-in">Nadaredo</span>
      </h1>
      <p className="hero__subtitle hero-in">
        Jasa Pembuatan Web App Custom, Sistem ERP &amp; Dashboard Operasional
      </p>
      <p className="hero__lead hero-in">
        Saya membangun sistem yang mengikuti alur kerja nyata di lapangan —
        dari order, gudang, dan produksi, sampai laporan yang siap dipakai
        mengambil keputusan.
      </p>
      <div className="hero__cta hero-in">
        <a
          className="btn btn--primary"
          href="https://wa.me/6282324164965"
          target="_blank"
          rel="noreferrer"
          data-cursor="Chat yuk"
        >
          Chat WhatsApp ↗
        </a>
        <button className="btn btn--ghost" onClick={() => go('selected')} data-cursor="Lihat proyek">
          Selected Work ↓
        </button>
      </div>
      <figure className="hero__portrait hero-in">
        <img src="rezi.webp" alt="Rezi Palifta Nadaredo" />
        <figcaption>Rezi Palifta Nadaredo — Semarang</figcaption>
      </figure>
      <p className="hero__scroll" aria-hidden="true">Scroll untuk menjelajah</p>
    </section>
  );
}
