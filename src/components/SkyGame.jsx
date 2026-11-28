import { useLayoutEffect, useRef, useState } from 'react';
import { createEngine } from '../game/engine';
import { STATIONS } from '../game/stations';
import StationCard from './StationCard';

const btn = 'flex-none whitespace-nowrap rounded-full border border-line/25 bg-card/70 px-4 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-fg/10';

/** Full-screen airplane mode: explore the portfolio by flying a plane. Optional, opened from the "Fly the plane" button. */
export default function SkyGame({ onClose }) {
  const cv = useRef(null), cv3 = useRef(null), api = useRef(null), closeRef = useRef(onClose);
  closeRef.current = onClose;
  const [docked, setDocked] = useState(null);
  const [visited, setVisited] = useState(0);
  const [tour, setTour] = useState(false);
  const [slow, setSlow] = useState(true);
  const [muted, setMuted] = useState(false);
  const [hint, setHint] = useState(true);

  useLayoutEffect(() => {
    const html = document.documentElement, prev = html.style.overflow;
    html.style.overflow = 'hidden';
    api.current = createEngine({
      canvas: cv.current, canvas3d: cv3.current,
      onDock: setDocked, onUndock: () => setDocked(null), onVisit: setVisited, onTour: setTour, onExit: () => closeRef.current(),
    });
    const t = setTimeout(() => setHint(false), 8000);
    return () => {
      clearTimeout(t);
      api.current?.destroy();
      api.current = null;
      html.style.overflow = prev;
    };
  }, []);

  const station = STATIONS.find((s) => s.id === docked);
  return (
    <div className="dark fixed inset-0 z-[60] touch-none select-none bg-[#0b1230] text-fg" role="dialog" aria-label="Airplane mode">
      <canvas ref={cv} className="absolute inset-0 h-full w-full" />
      <canvas ref={cv3} className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="absolute left-4 top-4 flex items-center gap-2">
        <button onClick={onClose} className={btn}>✕ Close</button>
        <span className="chip bg-card/70">🧭 {visited}/{STATIONS.length} islands</span>
      </div>
      {hint && !station && <p className="pointer-events-none absolute left-1/2 top-20 w-[90vw] max-w-md -translate-x-1/2 rounded-2xl bg-card/80 px-4 py-2 text-center text-sm text-muted">Tap an island to fly there, or pilot it yourself (mouse, touch, or arrow keys). Space = boost.</p>}
      {visited === STATIONS.length && <p className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 rounded-full bg-amber-300 px-5 py-2 font-bold text-[#0b1230]">🎉 All islands explored. Thanks for visiting!</p>}
      {station && <StationCard station={station} onContinue={() => api.current.undock()} />}

      <div className="absolute inset-x-0 bottom-0 flex gap-2 overflow-x-auto px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2" style={{ touchAction: 'pan-x' }}>
        {STATIONS.map((s) => <button key={s.id} onClick={() => api.current.flyTo(s.id)} className={btn}>{s.label}</button>)}
        <button onClick={() => (tour ? api.current.stopTour() : api.current.startTour())} className={btn}>{tour ? '⏹ Stop tour' : '▶ Auto tour'}</button>
        <button onClick={() => { api.current.setSlow(!slow); setSlow(!slow); }} className={btn}>{slow ? '🐢 Slow' : '🚀 Fast'}</button>
        <button onClick={() => setMuted(api.current.toggleMute())} className={btn}>{muted ? '🔇 Sound' : '🔊 Sound'}</button>
        <button className={btn} aria-label="Hold to boost" onPointerDown={(e) => { e.stopPropagation(); api.current.boost(true); }}
          onPointerUp={() => api.current.boost(false)} onPointerLeave={() => api.current.boost(false)} onPointerCancel={() => api.current.boost(false)}>⚡ Boost</button>
      </div>
    </div>
  );
}
