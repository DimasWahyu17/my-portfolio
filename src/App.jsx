import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Navbar from './components/Navbar';
import Rail from './components/Rail';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

// Airplane mode is loaded on demand only (Three.js doesn't weigh down the main page)
const SkyGame = lazy(() => import('./components/SkyGame'));

export default function App() {
  const [sky, setSky] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (sky) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [sky]);

  // Soft spotlight that follows the cursor on .spot cards
  useEffect(() => {
    const on = (e) => {
      const card = e.target.closest?.('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', on);
    return () => document.removeEventListener('pointermove', on);
  }, []);

  // Initialize AOS once for lightweight per-card scroll reveals.
  useEffect(() => {
    let active = true;
    import('aos').then(({ default: AOS }) => {
      if (!active) return;
      AOS.init({
        once: true,
        offset: 72,
        duration: 450,
        easing: 'ease-out-cubic',
      });
    });
    return () => { active = false; };
  }, []);

  return (
    <>
      <Navbar onPlay={() => setSky(true)} />
      <Rail />
      <main className="page-enter">
        <Hero onPlay={() => setSky(true)} /><About /><Experience /><Projects /><Certificates /><Achievements /><Skills /><Contact />
      </main>
      <footer className="px-5 py-10 text-center font-mono text-xs uppercase tracking-widest text-muted">© {new Date().getFullYear()} Dimas Wahyu</footer>
      {sky && (
        <Suspense fallback={<div className="fixed inset-0 z-[60] grid place-items-center bg-[#0b1230] text-white">Preparing the sky…</div>}>
          <SkyGame onClose={() => setSky(false)} />
        </Suspense>
      )}
    </>
  );
}
