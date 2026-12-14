import { navigateTo } from '../lib/motion';
import Logo from './Logo';
import HoverGridReveal from './HoverGridReveal';
import CapabilityArt from './CapabilityArt';
const CAPABILITIES = [
  {
    title: 'Pembuatan Web App Custom',
    items: ['Aplikasi internal perusahaan', 'Portal & dashboard tim', 'Form, persetujuan, dan notifikasi'],
  },
  {
    title: 'Sistem ERP & Produksi',
    items: ['Order, BOM, dan purchasing', 'Gudang bahan baku & finished goods', 'Produksi, QC, dan pengiriman'],
  },
  {
    title: 'Dashboard Real-Time & Otomasi Laporan',
    items: ['KPI dan progres operasional', 'Efisiensi line & target produksi', 'Export Excel siap presentasi'],
  },
  {
    title: 'Integrasi Alur Kerja Bisnis',
    items: ['Pemetaan proses manual ke digital', 'Hak akses per peran departemen', 'Pelatihan dan pendampingan tim'],
  },
];

export default function Info() {
  return (
    <>
      <section className="section" id="info">
        <div className="section__head" data-reveal>
          <h2>Info</h2>
          <p>
            Operator yang jadi developer: saya memahami lantai produksi
            sekaligus kode yang menjalankannya.
          </p>
        </div>

        <div className="info-grid">
          <figure className="info-grid__portrait" data-reveal>
            <img src="rezi.webp" alt="Rezi Palifta Nadaredo" loading="lazy" />
            <figcaption>Rezi Palifta Nadaredo</figcaption>
          </figure>

          <div className="info-grid__bio" data-reveal>
            <p>
              Saya <strong>Rezi Palifta Nadaredo</strong>, lulusan{' '}
              <strong>S1 Teknik Informatika Universitas Semarang</strong>{' '}
              (cum laude, IPK 3.80). Saat ini saya bekerja sebagai{' '}
              <strong>IT Inventory Staff di PT Jumpwin Sports Indonesia</strong>,
              pabrik garmen di Semarang, di mana saya membangun dan merawat
              sistem ERP produksi yang dipakai lintas departemen.
            </p>
            <p>
              Latar belakang saya menggabungkan pengalaman operasional
              manufaktur, pengelolaan inventori, dan pengolahan data Excel
              dengan pembuatan web app custom, sistem ERP, dan dashboard
              interaktif. Karena pernah berada di sisi operasional, saya
              merancang sistem mengikuti cara tim benar-benar bekerja —
              bukan sebaliknya.
            </p>
          </div>

          <dl className="info-grid__facts" data-reveal>
            <div>
              <dt>Pendidikan</dt>
              <dd>S1 Teknik Informatika, Universitas Semarang — cum laude, IPK 3.80</dd>
            </div>
            <div>
              <dt>Pekerjaan</dt>
              <dd>IT Inventory Staff, PT Jumpwin Sports Indonesia</dd>
            </div>
            <div>
              <dt>Fokus</dt>
              <dd>Web app custom, sistem ERP, dashboard operasional</dd>
            </div>
            <div>
              <dt>Basis</dt>
              <dd>Semarang, Indonesia · WIB (UTC+7)</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="section__head" data-reveal>
          <h2>Capabilities</h2>
          <p>Layanan yang bisa saya kerjakan untuk bisnis dan tim operasional Anda.</p>
        </div>
        <div className="cap-grid">
          {CAPABILITIES.map((cap, i) => (
            <article className="cap-card" key={cap.title} data-reveal>
              <span className="cap-card__num">0{i + 1}</span>
              <CapabilityArt index={i} />
              <h3>{cap.title}</h3>
              <ul>
                {cap.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <div className="contact-zone">
        <HoverGridReveal />
        <section className="section contact" id="contact">
        <p className="contact__kicker" data-reveal>
          Punya proses manual yang ingin dijadikan sistem?
        </p>
        <h2 className="contact__title" data-reveal>
          Mari diskusikan
          <br />
          proyek Anda.
        </h2>
        <div className="contact__actions" data-reveal>
          <a
            className="btn btn--primary"
            href="https://wa.me/6282324164965"
            target="_blank"
            rel="noreferrer"
            data-cursor="Chat yuk"
          >
            WhatsApp 082324164965 ↗
          </a>
          <a className="btn btn--ghost" href="mailto:reziipn@gmail.com" data-cursor="Kirim email">
            reziipn@gmail.com
          </a>
          <a
            className="btn btn--ghost"
            href="https://rezipn.github.io/porto-rezi/"
            target="_blank"
            rel="noreferrer"
            data-cursor="Lihat porto lama"
          >
            Portofolio ↗
          </a>
        </div>
        <a className="contact__email" href="mailto:reziipn@gmail.com" data-reveal>
          reziipn@gmail.com
        </a>
        </section>
      </div>

      <footer className="footer">
        <p className="footer__brand"><Logo className="footer__logo" /><span>© 2026 Rezi Palifta Nadaredo. Seluruh hak cipta dilindungi.</span></p>
        <p>
          <a href="https://github.com/rezipn" target="_blank" rel="noreferrer">GitHub</a>
          {' · '}
          <a href="https://www.linkedin.com/in/reziipn" target="_blank" rel="noreferrer">LinkedIn</a>
          {' · '}
          <a href="https://wa.me/6282324164965" target="_blank" rel="noreferrer">WhatsApp</a>
        </p>
        <button
          className="footer__top"
          onClick={() => navigateTo('top')}
        >
          Kembali ke atas ↑
        </button>
      </footer>
    </>
  );
}
