import { useEffect, useState } from 'react';
import { STATIONS } from '../game/stations';
import { useScrollProgress, useScrollSpy } from '../hooks/useScrollSpy';
import Plane from './Plane';

const IDS = STATIONS.map((s) => s.id);

/** Jalur penerbangan di tepi kiri: titik = bagian halaman, pesawat bergerak mengikuti scroll. */
export default function Rail() {
  const active = useScrollSpy(IDS);
  const progress = useScrollProgress();
  const [pos, setPos] = useState({});

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const next = {};
      IDS.forEach((id) => { const el = document.getElementById(id); if (el && max > 0) next[id] = Math.min(100, Math.max(0, ((el.offsetTop - 80) / max) * 100)); });
      setPos(next);
    };
    measure();
    const t = setTimeout(measure, 800);
    addEventListener('resize', measure);
    return () => { clearTimeout(t); removeEventListener('resize', measure); };
  }, []);

  return (
    <aside className="fixed left-6 top-1/2 z-30 hidden h-[56vh] -translate-y-1/2 xl:block" aria-label="Posisi pada halaman">
      <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-line/25" />
      {STATIONS.map((s) => (
        <a key={s.id} href={`#${s.id}`} style={{ top: `${pos[s.id] ?? 0}%` }} className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2" aria-label={s.label}>
          <span className={`block rounded-full transition-all ${active === s.id ? 'h-3.5 w-3.5' : 'h-2 w-2 opacity-70'}`} style={{ background: s.color }} />
          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-card px-2 py-1 font-mono text-[10px] uppercase tracking-wider opacity-0 transition group-hover:opacity-100">{s.label}</span>
        </a>
      ))}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: `${progress}%` }}>
        <Plane className="h-6 w-6 rotate-90" />
      </div>
    </aside>
  );
}
