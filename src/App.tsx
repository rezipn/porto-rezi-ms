import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Header from './components/Header';
import MenuOverlay from './components/MenuOverlay';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Hero from './components/Hero';
import Selected from './components/Selected';
import Archive from './components/Archive';
import Published from './components/Published';
import Info from './components/Info';
import { finePointer, prefersReducedMotion, type NavDetail } from './lib/motion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(() => !prefersReducedMotion());
  const lenisRef = useRef<Lenis | null>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const lockCount = useRef(0);
  const transitioning = useRef(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Lenis smooth scroll kental, terintegrasi ticker GSAP ScrollTrigger.
  useEffect(() => {
    if (prefersReducedMotion() || !finePointer()) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Kunci scroll saat drawer/menu terbuka.
  useEffect(() => {
    const onLock = (e: Event) => {
      const locked = (e as CustomEvent<boolean>).detail;
      lockCount.current = Math.max(0, lockCount.current + (locked ? 1 : -1));
      if (lockCount.current > 0 || transitioning.current) lenisRef.current?.stop();
      else lenisRef.current?.start();
    };
    window.addEventListener('porto:scroll-lock', onLock);
    return () => window.removeEventListener('porto:scroll-lock', onLock);
  }, []);

  // Navigasi antar-section ala mschristensen (satu halaman, rasa rute):
  // klik nav header = fade-through-dark; klik menu overlay = wipe panel
  // hijau pucat miring -2,5deg. Swap instan di balik cover, reveal jalan
  // saat cover membuka, indikator aktif pindah bersama halaman baru.
  useEffect(() => {
    let busy = false;
    let queued: NavDetail | null = null;

    const jump = (id: string) => {
      const el = id === 'top' ? null : document.getElementById(id);
      const y = el ? el.getBoundingClientRect().top + window.scrollY - 8 : 0;
      if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
      ScrollTrigger.refresh();
      return el;
    };

    // Reveal section tujuan: headline line-mask, teks blur-fade, kartu
    // rise+scale stagger; pill muncul outline transparan lalu terisi.
    const reveal = (id: string) => {
      window.dispatchEvent(new CustomEvent<string>('porto:active', { detail: id }));
      const scope = id === 'top' ? document.querySelector('.hero') : document.getElementById(id);
      if (!scope) return;
      const head = scope.querySelector('.section__head h2, .contact__title, .hero__title');
      if (head) {
        gsap.fromTo(head,
          { yPercent: 60, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          { yPercent: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1,
            ease: 'power4.out', overwrite: 'auto', clearProps: 'clipPath,transform' });
      }
      const items = scope.querySelectorAll('[data-reveal], .hero-in');
      if (items.length) {
        gsap.fromTo(items,
          { opacity: 0, y: 36, scale: 0.985, filter: 'blur(4px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.95,
            stagger: 0.08, ease: 'power4.out', overwrite: 'auto',
            clearProps: 'filter,transform' });
      }
      gsap.fromTo('.menu-pill',
        { backgroundColor: 'rgba(6, 35, 31, 0)', boxShadow: '0 0 0 1px rgba(242,242,240,0.65)' },
        { backgroundColor: '', boxShadow: '', duration: 0.6, delay: 0.15,
          ease: 'power2.out', clearProps: 'backgroundColor,boxShadow' });
      const el = id === 'top' ? null : document.getElementById(id);
      el?.setAttribute('tabindex', '-1');
      el?.focus({ preventScroll: true });
    };

    const run = (nav: NavDetail) => {
      busy = true;
      transitioning.current = true;
      lenisRef.current?.stop();
      const done = () => {
        busy = false;
        transitioning.current = false;
        lenisRef.current?.start();
        if (queued) { const q = queued; queued = null; run(q); }
      };
      const swap = () => { setMenuOpen(false); jump(nav.id); reveal(nav.id); };

      if (nav.source === 'wipe' && wipeRef.current) {
        const panel = wipeRef.current;
        const travel = window.innerHeight * 1.18;
        gsap.timeline({ onComplete: done })
          .set(panel, { visibility: 'visible' })
          .fromTo(panel, { y: travel, rotate: -2.5 },
            { y: 0, duration: 0.8, ease: 'power3.inOut' })
          .add(swap)
          .to(panel, { y: -travel, duration: 0.8, ease: 'power3.inOut' }, '+=0.05')
          .set(panel, { visibility: 'hidden' });
      } else if (fadeRef.current) {
        const cover = fadeRef.current;
        gsap.timeline({ onComplete: done })
          .set(cover, { visibility: 'visible' })
          .fromTo(cover, { opacity: 0 },
            { opacity: 1, duration: 0.5, ease: 'power2.inOut' })
          .add(swap)
          .to(cover, { opacity: 0, duration: 0.65, ease: 'power2.out' }, '+=0.05')
          .set(cover, { visibility: 'hidden' });
      } else { swap(); done(); }
    };

    const onNav = (e: Event) => {
      const nav = (e as CustomEvent<NavDetail>).detail;
      if (nav.id !== 'top' && !document.getElementById(nav.id)) return;
      if (prefersReducedMotion()) {
        setMenuOpen(false);
        jump(nav.id);
        window.dispatchEvent(new CustomEvent<string>('porto:active', { detail: nav.id }));
        return;
      }
      if (busy) { queued = nav; return; } // klik beruntun: tujuan terakhir diantre
      run(nav);
    };
    window.addEventListener('porto:navigate', onNav);
    return () => window.removeEventListener('porto:navigate', onNav);
  }, []);

  // Koreografi reveal: headline mask+blur, kartu blur-to-sharp, visual clip.
  useEffect(() => {
    if (loading) return;
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-in',
        { opacity: 0, y: 54, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.1, ease: 'power4.out' });

      gsap.utils.toArray<HTMLElement>('.section__head h2, .contact__title').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 64, filter: 'blur(12px)', clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', clipPath: 'inset(0 0 0% 0)',
            duration: 1, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.querySelector(':scope > h2')) return; // headline ditangani di atas
        gsap.fromTo(el,
          { opacity: 0, y: 36, scale: 0.985, filter: 'blur(4px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.95, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });

      // Panel visual: clip reveal dari bawah + isi scale 1.12->1 de-blur + parallax ringan
      gsap.utils.toArray<HTMLElement>('[data-visual]').forEach((el) => {
        const inner = el.firstElementChild as HTMLElement | null;
        gsap.fromTo(el,
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        if (inner) {
          gsap.fromTo(inner,
            { scale: 1.12, filter: 'blur(10px)' },
            { scale: 1, filter: 'blur(0px)', duration: 1, ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
          gsap.fromTo(inner, { yPercent: -4 },
            { yPercent: 4, ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
        }
      });
    });
    ScrollTrigger.refresh();
    const refreshTimers = [300, 900].map((ms) =>
      window.setTimeout(() => ScrollTrigger.refresh(), ms));
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    window.addEventListener('orientationchange', onLoad);
    return () => {
      refreshTimers.forEach(clearTimeout);
      window.removeEventListener('load', onLoad);
      window.removeEventListener('orientationchange', onLoad);
      ctx.revert();
    };
  }, [loading]);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <div ref={fadeRef} className="nav-fade" aria-hidden="true" />
      <div ref={wipeRef} className="nav-wipe" aria-hidden="true" />
      <Cursor />
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Selected />
        <Archive />
        <Published />
        <Info />
      </main>
    </>
  );
}
