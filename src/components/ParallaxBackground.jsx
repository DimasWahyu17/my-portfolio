import { ParallaxLayer } from './Parallax';

/**
 * Latar parallax: tiga orb (cahaya) yang bergerak pada kecepatan berbeda
 * saat halaman di-scroll. Dipasang di belakang konten Hero.
 */
export function ParallaxBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <ParallaxLayer speed={0.18} className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-accent/10 blur-[80px]" />
      <ParallaxLayer speed={0.32} className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-accent2/10 blur-[100px]" />
      <ParallaxLayer speed={0.24} className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-purple-500/10 blur-[70px]" />
    </div>
  );
}