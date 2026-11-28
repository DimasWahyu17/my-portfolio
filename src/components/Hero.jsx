import { profile } from '../data/profile';
import PaperPlane from './PaperPlane';
import Plane from './Plane';
import TechIcon from './TechIcon';
import foto from '../assets/foto.webp';
import { useEffect, useState } from 'react';
const ROLES = profile.roles;

function TypingText() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <span className="inline-flex items-center gap-1">
      <span className="text-accent2">{displayed}</span>
      <span className="inline-block w-0.5 h-6 bg-accent2" style={{ animation: 'blink 1s step-end infinite' }} aria-hidden="true" />
    </span>
  );
}

export default function Hero({ onPlay }) {
  const [first, last] = profile.name.split(' ');
  return (
    <section 
      id="home" 
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      style={{
        background: 'linear-gradient(#0b1230, #1e2166 50%, #3a2f7a 80%, #5b3f86) fixed',
        position: 'relative',
      }}
    >
      {/* A single lightweight set of decorative orbs */}
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-accent/10 blur-[80px] animate-float" />
        <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-accent2/8 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-purple-500/8 blur-[70px] animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <PaperPlane />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.3em] text-accent2">Portfolio 2026</p>
          <h1 className="mt-5 font-display text-6xl font-extrabold leading-[.95] tracking-tight sm:text-7xl lg:text-8xl">
            {first}<br />
            <span className="relative inline-block text-accent">
              {last}
              <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true">
                <path d="M2 8 Q 25 0 50 8 T 100 8 T 150 8 T 198 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-8 font-display text-xl font-semibold sm:text-2xl min-h-[2rem]">
            <TypingText />
          </p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{profile.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cv} download="CV_Dimas_Wahyu.pdf" className="btn-primary" style={{ background: 'linear-gradient(135deg,#7adfd0,#6bb8ff)' }}>
              ⬇ Download CV
            </a>
            <button onClick={onPlay} className="btn-ghost"><Plane className="h-5 w-5" />Fly the plane</button>
            <a href="#contact" className="btn-ghost">Contact me</a>
          </div>
          <div className="mt-6 flex gap-5 text-sm text-muted">
            <a href={profile.github} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-fg transition-colors"><TechIcon name="GitHub" />GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-fg transition-colors"><TechIcon name="LinkedIn" />LinkedIn</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -right-4 top-2 h-20 w-20 rounded-full bg-accent shadow-[0_0_70px_rgba(255,209,102,.45)]" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 aspect-square w-[128%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <div className="relative h-full w-full animate-[spin_32s_linear_infinite] rounded-full border border-dashed border-accent/30">
              <Plane className="absolute -top-4 left-1/2 h-8 w-8 -translate-x-1/2 drop-shadow-[0_0_8px_rgba(255,209,102,0.5)]" />
            </div>
          </div>
          <div className="absolute left-1/2 top-1/2 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <div className="h-full w-full animate-[spin_20s_linear_infinite_reverse] rounded-full border border-dotted border-accent2/20" />
          </div>
          <img
            src={foto}
            alt={`Photo of ${profile.name}`}
            width={1024}
            height={1536}
            fetchPriority="high"
            decoding="async"
            className="relative aspect-[4/5] w-3/4 rounded-b-3xl rounded-t-[20px] border border-line/20 object-cover object-top shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
}
