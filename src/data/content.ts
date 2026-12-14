export type Category = 'Web App & ERP' | 'Dashboard & Data' | 'UI & Visual';

export interface Project {
  id: string;
  title: string;
  client: string;
  category: Category;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  tint: string;
  /** Path gambar di public/, mis. 'projects/nestly.png'. Kosong = panel pastel. */
  image?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    id: 'zeerp',
    title: 'zeerp — ERP Produksi Garmen',
    client: 'PT Jumpwin Sports Indonesia',
    category: 'Web App & ERP',
    year: '2026',
    summary:
      'Sistem ERP garmen terpusat: Order, BOM, Purchasing, Gudang Bahan Baku & Finished Goods, Cutting, Produksi per Jam, QC, Dashboard Real-Time, dan Export Excel.',
    role: 'Perancang & pengembang sistem (solo IT)',
    stack: ['Angular', 'TypeScript', 'Supabase', 'PostgreSQL', 'ExcelJS'],
    tint: '#c4e7ac',
    image: 'projects/zeerp.webp',
    link: 'https://rezipn.github.io/zeerp/',
  },
  {
    id: 'idcpns',
    title: 'IDCPNS — Latihan SKD CPNS',
    client: 'Proyek personal',
    category: 'Web App & ERP',
    year: '2026',
    summary:
      'Aplikasi latihan SKD dengan bank soal TWK, TIU, dan TKP beserta pembahasan, mode tryout berbatas waktu, dan navigasi ala CAT.',
    role: 'Pengembang frontend',
    stack: ['React', 'Vite', 'TypeScript'],
    tint: '#f2d8a7',
    image: 'projects/idcpns.webp',
    link: 'https://rezipn.github.io/idcpns/',
  },
  {
    id: 'zeetendance',
    title: 'Zeetendance — Absensi Digital',
    client: 'Proyek portofolio',
    category: 'Web App & ERP',
    year: '2026',
    summary:
      'PWA absensi dengan GPS dan selfie, pengajuan cuti/lembur/reimbursement, persetujuan HR, serta dashboard rekap kehadiran.',
    role: 'Pengembang frontend & UI',
    stack: ['React', 'Vite', 'TypeScript', 'PWA'],
    tint: '#a7d8e8',
    image: 'projects/zeetendance.webp',
    link: 'https://rezipn.github.io/zeetendance/',
  },
  {
    id: 'zeeplace',
    title: 'ZeePlace — Game 3D Interaktif',
    client: 'Proyek personal',
    category: 'UI & Visual',
    year: '2026',
    summary:
      'Rumah bermain 3D di browser dengan tiga mini-game orisinal: pasangan kartu, tebak kombinasi, dan dapur kue interaktif.',
    role: 'Pengembang & perancang interaksi 3D',
    stack: ['Three.js', 'JavaScript', 'WebGL'],
    tint: '#e8b7d4',
    image: 'projects/zeeplace.webp',
    link: 'https://rezipn.github.io/zeeplace/',
  },
  {
    id: 'nestly',
    title: 'Nestly — Keuangan Pasangan',
    client: 'Proyek personal',
    category: 'Dashboard & Data',
    year: '2026',
    summary:
      'Aplikasi keuangan untuk Pasangan: tujuan tabungan, kontribusi, transaksi, dan saldo per orang dengan autentikasi serta aturan akses data.',
    role: 'Pengembang frontend',
    stack: ['Angular', 'Supabase', 'PostgreSQL'],
    tint: '#bcd8b0',
    image: 'projects/nestly.png',
    link: 'https://rezipn.github.io/nestly/',
  },
  {
    id: 'notazee',
    title: 'NotaZee — Pembuat Nota & Invoice',
    client: 'Proyek personal',
    category: 'Web App & ERP',
    year: '2026',
    summary:
      'Pembuat nota dan invoice cepat untuk usaha kecil, dengan perhitungan diskon dan pajak serta tampilan siap cetak.',
    role: 'Pengembang & perancang UI',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    tint: '#f4c6a5',
    image: 'projects/notazee.png',
    link: 'https://rezipn.github.io/nota-zee/',
  },
  {
    id: 'bestie-bill',
    title: 'Bestie Bill — Split Bill',
    client: 'Proyek personal',
    category: 'Dashboard & Data',
    year: '2026',
    summary:
      'Aplikasi patungan untuk membagi tagihan bersama secara transparan, lengkap dengan rincian per orang.',
    role: 'Pengembang full-stack',
    stack: ['JavaScript', 'Node.js', 'Express'],
    tint: '#c9c2ec',
    image: 'projects/bestie-bill.webp',
  },
  {
    id: 'gunung-mas',
    title: 'PT Gunung Mas Indah — Company Profile',
    client: 'PT Gunung Mas Indah, Semarang',
    category: 'UI & Visual',
    year: '2025',
    summary:
      'Website company profile distributor pelumas resmi di Semarang: profil perusahaan, katalog layanan, dan kontak bisnis.',
    role: 'Pengembang & perancang UI',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    tint: '#d9e2a3',
    image: 'projects/gunungmas.png',
    link: 'https://gunungmasindahpt.com/',
  },
  {
    id: 'porto-rezi',
    title: 'porto-rezi — Portofolio Interaktif',
    client: 'Proyek personal',
    category: 'UI & Visual',
    year: '2026',
    summary:
      'Portofolio monokrom dengan swarm kursor canvas yang membangun halaman secara bertahap dan animasi mengetik.',
    role: 'Pengembang & perancang gerak',
    stack: ['Angular', 'Canvas', 'SCSS'],
    tint: '#cfd4d1',
    image: 'projects/porto-rezi.webp',
    link: 'https://rezipn.github.io/porto-rezi/',
  },
  {
    id: 'dribbble-future',
    title: 'Start here for conversations about the future.',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi desain antarmuka bertema percakapan masa depan di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#d7e8c9',
    image: 'projects/dribbble-future.webp',
    link: 'https://dribbble.com/shots/26030689-Start-here-for-conversations-about-the-future',
  },
  {
    id: 'dribbble-macos',
    title: 'macOS UI Design',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi desain antarmuka bergaya macOS di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#cfd9e8',
    image: 'projects/dribbble-macos.webp',
    link: 'https://dribbble.com/shots/23748589-macOS-UI-Design',
  },
  {
    id: 'dribbble-spaces',
    title: 'Landing Pages Spaces',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi desain landing page bertema ruang/space di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#e6d7c3',
    image: 'projects/dribbble-spaces.webp',
    link: 'https://dribbble.com/shots/23748105-Landing-Pages-Spaces',
  },
  {
    id: 'dribbble-banking',
    title: 'Banking App Concept UI',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Konsep antarmuka aplikasi perbankan yang dieksplorasi di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#bcd8d2',
    image: 'projects/dribbble-banking.webp',
    link: 'https://dribbble.com/shots/23728239-Banking-App-Concept-UI',
  },
  {
    id: 'dribbble-message-dashboard',
    title: 'Message Dashboard',
    client: 'Dribbble — @reziipn',
    category: 'Dashboard & Data',
    year: 'Dribbble',
    summary: 'Eksplorasi UI dashboard pesan di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#d9cdea',
    image: 'projects/dribbble-message-dashboard.webp',
    link: 'https://dribbble.com/shots/23722915-Message-Dashboard',
  },
  {
    id: 'dribbble-landing-studio',
    title: 'Landing page studio',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi desain landing page studio kreatif di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#f0d3c0',
    image: 'projects/dribbble-landing-studio.webp',
    link: 'https://dribbble.com/shots/23709402-Landing-page-studio',
  },
  {
    id: 'dribbble-ui-dashboard',
    title: 'UI Dashboard',
    client: 'Dribbble — @reziipn',
    category: 'Dashboard & Data',
    year: 'Dribbble',
    summary: 'Eksplorasi UI dashboard di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#c3d9ec',
    image: 'projects/dribbble-ui-dashboard.webp',
    link: 'https://dribbble.com/shots/23689720-UI-Dashboard',
  },
  {
    id: 'dribbble-studio-creative',
    title: 'Studio Creative Landing Page',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi landing page studio kreatif di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#e8c9d4',
    image: 'projects/dribbble-studio-creative.webp',
    link: 'https://dribbble.com/shots/23687281-Studio-Creative-Landing-Page',
  },
  {
    id: 'dribbble-auth',
    title: 'Sign Up / Sign In Page UI Design',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi desain halaman sign up dan sign in di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#d3e4cf',
    image: 'projects/dribbble-auth.webp',
    link: 'https://dribbble.com/shots/23674087-Sign-Up-Sign-In-Page-UI-Design',
  },
  {
    id: 'dribbble-weather',
    title: 'Weather App UI Design',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi antarmuka aplikasi cuaca di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#bcd9ea',
    image: 'projects/dribbble-weather.webp',
    link: 'https://dribbble.com/shots/23669000-Weather-App-UI-Design',
  },
  {
    id: 'dribbble-automotive',
    title: 'Landing Page Automotive',
    client: 'Dribbble — @reziipn',
    category: 'UI & Visual',
    year: 'Dribbble',
    summary: 'Eksplorasi landing page bertema otomotif di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#e2d3b8',
    image: 'projects/dribbble-automotive.webp',
    link: 'https://dribbble.com/shots/23658047-Landing-Page-Automotive',
  },
  {
    id: 'dribbble-dashboard-studio',
    title: 'Dashboard Studio Design',
    client: 'Dribbble — @reziipn',
    category: 'Dashboard & Data',
    year: 'Dribbble',
    summary: 'Eksplorasi desain dashboard studio di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#c9dcc9',
    image: 'projects/dribbble-dashboard-studio.webp',
    link: 'https://dribbble.com/shots/23657798-Dashboard-Studio-Design',
  },
  {
    id: 'dribbble-ecommerce-dashboard',
    title: 'E-commerce Dashboard Design',
    client: 'Dribbble — @reziipn',
    category: 'Dashboard & Data',
    year: 'Dribbble',
    summary: 'Eksplorasi desain dashboard e-commerce di Figma.',
    role: 'UI/Visual Designer',
    stack: ['Figma', 'UI Design'],
    tint: '#f2d8a7',
    image: 'projects/dribbble-ecommerce-dashboard.webp',
    link: 'https://dribbble.com/shots/23644489-E-commerce-Dashboard-Design',
  },
];

export interface Note {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  body: string[];
}

export const notes: Note[] = [
  {
    id: 'excel-ke-web',
    title: 'Dari Rekap Excel Manual ke Sistem Web Terpusat',
    category: 'Transformasi Proses',
    year: '2026',
    summary:
      'Bagaimana alur rekap yang tersebar di banyak file Excel diubah menjadi satu sistem web dengan data yang sama untuk semua departemen.',
    body: [
      'Masalah klasik di operasional: setiap departemen punya file Excel sendiri. Angka yang sama dihitung ulang berkali-kali, versi file tidak jelas mana yang terbaru, dan pimpinan menunggu rekap manual sebelum bisa mengambil keputusan.',
      'Pendekatan yang saya pakai adalah memetakan dulu alur nyata di lapangan — siapa menginput apa, kapan, dan siapa yang membutuhkan hasilnya — baru kemudian membangun modul web mengikuti alur tersebut, bukan memaksa tim mengikuti alur aplikasi.',
      'Hasilnya: satu sumber data terpusat, input dilakukan sekali di titik kejadian, dan laporan yang sebelumnya direkap manual kini tersedia kapan saja, termasuk ekspor Excel dengan format siap presentasi untuk kebutuhan yang masih membutuhkan file.',
    ],
  },
  {
    id: 'arsitektur-garmen',
    title: 'Arsitektur Modul Produksi Garmen',
    category: 'Arsitektur Sistem',
    year: '2026',
    summary:
      'Merancang modul Order, BOM, Gudang, Cutting, Produksi, QC, dan Pengiriman agar saling terhubung mengikuti aliran barang yang sebenarnya.',
    body: [
      'Di pabrik garmen, barang bergerak melalui rantai yang jelas: order masuk, kebutuhan bahan dihitung dari BOM, bahan dibeli dan disimpan, dipotong menjadi panel, dijahit per line produksi, diperiksa QC, lalu dikirim sebagai finished goods.',
      'Arsitektur zeerp mengikuti rantai itu persis. Setiap modul mencatat pergerakan stoknya sendiri — termasuk per warna — sehingga posisi barang bisa ditelusuri dari bahan baku sampai surat jalan, dan titik macet per departemen terlihat dari panel progres.',
      'Hak akses dibedakan per peran departemen: setiap tim hanya menginput wilayahnya, sementara manajemen melihat keseluruhan. Ini menjaga data tetap rapi tanpa menambah beban administrasi.',
    ],
  },
  {
    id: 'pelaporan-real-time',
    title: 'Pelaporan Real-Time untuk Keputusan Harian',
    category: 'Dashboard & Data',
    year: '2026',
    summary:
      'Dashboard operasional yang memperbarui progres produksi, efisiensi line, dan posisi stok tanpa menunggu laporan akhir hari.',
    body: [
      'Keputusan operasional tidak bisa menunggu rekap besok pagi. Ketika output produksi dicatat per jam, efisiensi tiap line bisa dihitung saat itu juga dari SMV, jumlah tenaga kerja, dan jam kerja yang berjalan.',
      'Dashboard yang baik bukan yang paling banyak grafiknya, melainkan yang menjawab tiga pertanyaan: apa yang sedang berjalan, apa yang tertinggal, dan di mana macetnya. Karena itu panel progres per departemen menampilkan antrean, aktivitas terakhir, dan status setiap tahap.',
      'Untuk kebutuhan formal, data yang sama diekspor ke Excel per periode atau per order dengan format rapi — berbordir, berheader, dan siap dibagikan — tanpa input ulang.',
    ],
  },
  {
    id: 'produksi-per-jam',
    title: 'Menghitung Efisiensi Line dari Output per Jam',
    category: 'Dashboard & Data',
    year: '2026',
    summary:
      'Menerjemahkan lembar hitung efisiensi pabrik menjadi input per jam yang otomatis menghitung target dan capaian setiap line.',
    body: [
      'Efisiensi line jahit dihitung dari SMV (standar menit per potong), output aktual, jumlah operator, dan jam kerja. Di lembar Excel, rumus ini rawan tertimpa dan sulit diaudit.',
      'Di sistem web, operator cukup menginput output per jam. Target dihitung otomatis dari rumus yang sama dengan lembar kerja pabrik, capaian dibandingkan secara langsung, dan tutup hari memposting totalnya menjadi data produksi resmi.',
      'Kuncinya adalah menghormati rumus yang sudah dipercaya tim IE di lapangan — sistem mengotomatiskan hitungannya, bukan mengganti metodenya.',
    ],
  },
];

export const zeerpModules = [
  'Order',
  'BOM',
  'Purchasing',
  'Gudang Bahan Baku',
  'Finished Goods',
  'Cutting',
  'Produksi per Jam',
  'QC',
  'Dashboard Real-Time',
  'Export Excel',
];

/** Selected Work: tepat 6 slot — zeerp sebagai studi kasus utama + 5 karya Dribbble pilihan. */
export const selectedIds = [
  'zeerp',
  'dribbble-future',
  'dribbble-macos',
  'dribbble-banking',
  'dribbble-ecommerce-dashboard',
  'dribbble-spaces',
];

export const selectedProjects: Project[] = selectedIds
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));
