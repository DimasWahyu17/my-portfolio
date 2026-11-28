import { useState } from 'react';
import Plane from './Plane';
import { useScrollProgress, useScrollSpy } from '../hooks/useScrollSpy';

const MENU = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { label: 'Portfolio', children: [{ id: 'projects', label: 'Projects' }, { id: 'achievements', label: 'Achievements' }, { id: 'certifications', label: 'Certifications' }] },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
const FLAT = MENU.flatMap((m) => m.children ?? [m]);
const IDS = FLAT.map((m) => m.id);

export default function Navbar({ onPlay }) {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(IDS);
  const progress = useScrollProgress();

  const link = (m, extra = '') => (
    <a key={m.id} href={`#${m.id}`} onClick={() => setOpen(false)}
       className={`rounded-full px-3 py-2 text-sm font-medium transition hover:bg-fg/10 ${active === m.id ? 'bg-fg/10 text-fg' : 'text-muted'} ${extra}`}>{m.label}</a>
  );
  const iconBtn = 'grid h-10 w-10 place-items-center rounded-full border border-line/15 transition hover:bg-fg/10';
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/10 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-extrabold"><Plane className="h-5 w-5" />Dimas Wahyu</a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {MENU.map((m) => (m.children ? (
            <div key={m.label} className="group relative">
              <button className="rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:bg-fg/10" aria-haspopup="true">{m.label} ▾</button>
              <div className="invisible absolute left-0 top-full min-w-[11rem] pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="glass flex flex-col p-2 shadow-xl">{m.children.map((c) => link(c, 'block'))}</div>
              </div>
            </div>
          ) : link(m)))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onPlay} className="btn-primary hidden px-4 py-2 text-sm md:inline-flex">✈ Fly the plane</button>
          <button onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open} className={`${iconBtn} md:hidden`}>{open ? '✕' : '☰'}</button>
        </div>
      </div>
      {open && <nav className="glass mx-4 mb-3 flex flex-col p-2 md:hidden" aria-label="Mobile navigation">{FLAT.map((m) => link(m, 'block'))}<button onClick={() => { setOpen(false); onPlay(); }} className="btn-primary mt-2">✈ Fly the plane</button></nav>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent" aria-hidden="true">
        <div className="h-full bg-gradient-to-r from-accent via-accent2 to-accent transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}
