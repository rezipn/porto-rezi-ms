import { useEffect, useState } from 'react';
import { selectedProjects } from '../data/content';
import Logo from './Logo';

/**
 * Loader singkat (maks ~1,2 dtk): nama naik dari mask, fill sage naik
 * dari bawah sebagai progress, jendela flipbook panel proyek berganti cepat.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    selectedProjects.forEach((p) => { if (p.image) { const i = new Image(); i.src = p.image; } });
    const start = performance.now();
    const DURATION = 1050;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out agar persen melambat mendekati 100
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      setFrame(Math.floor((now - start) / 150) % selectedProjects.length);
      if (t < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const project = selectedProjects[frame % Math.max(1, selectedProjects.length)] ?? {
    id: 'fallback',
    title: 'Rezi Palifta Nadaredo',
    tint: '#c4e7ac',
  };

  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__fill" style={{ transform: `scaleY(${pct / 100})` }} />
      <div className="loader__center">
        <Logo className="loader__logo" />
        <div className="loader__window" style={{ background: project.tint }}>
          {'image' in project && project.image ? (
            <img key={project.id} className="loader__img" src={project.image} alt="" fetchPriority="high" />
          ) : (
            <span key={project.id} className="loader__frame">
              {project.title.split('—')[0].trim()}
            </span>
          )}
        </div>
        <p className="loader__pct">{pct}%</p>
      </div>
      <div className="loader__name">
        <span className="loader__line"><span>Rezi Palifta Nadaredo</span></span>
        <span className="loader__line loader__line--sub">
          <span>Web App Custom · ERP · Dashboard</span>
        </span>
      </div>
    </div>
  );
}
