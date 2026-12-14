# porto-rezi-ms

Website portofolio editorial Rezi Palifta Nadaredo — jasa pembuatan web app
custom, sistem ERP & dashboard operasional. Terinspirasi struktur navigasi
portofolio designer/developer modern (mschristensen.com), dengan konten dan
aset orisinal.

## Stack

React 18 + TypeScript + Vite + GSAP (ScrollTrigger).

## Menjalankan

```bash
npm install
npm run dev      # pengembangan, http://localhost:5173
npm run build    # build produksi ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur

```
src/
  data/content.ts          # data proyek, catatan, modul zeerp
  components/
    Header.tsx             # nav atas, nama terbelah, superscript, tema, pill Menu
    MenuOverlay.tsx        # overlay full-screen 01 Index / 02 Capabilities / 03 Info
    Cursor.tsx             # cursor custom berlabel (desktop)
    Hero.tsx               # hero staggered reveal + ambient grid/gradient
    Selected.tsx           # studi kasus zeerp + drawer + strip horizontal
    Archive.tsx            # grid proyek + filter kategori beranimasi
    Published.tsx          # baris editorial case notes + reader drawer
    Info.tsx               # profil, capabilities, kontak, footer
    Drawer.tsx             # drawer/modal bersama
  App.tsx                  # tema light/dark + koreografi GSAP ScrollTrigger
  styles.css               # palet off-white / teal gelap / lime, responsif, reduced-motion
```
