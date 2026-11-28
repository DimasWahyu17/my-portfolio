import { useEffect, useRef } from 'react';

const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Pesawat terbang yang mengikuti kursor (atau terbang sendiri di layar sentuh). Hanya hiasan. */
export default function PaperPlane() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const cv = ref.current, g = cv.getContext('2d');
    const p = { x: -60, y: 0, a: 0 }, target = { x: 0, y: 0 }, trail = [];
    let w = 0, h = 0, t = 0, raf = 0, hovering = false;

    const resize = () => { const r = cv.getBoundingClientRect(); w = cv.width = r.width; h = cv.height = r.height; };
    const move = (e) => {
      const r = cv.getBoundingClientRect();
      hovering = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      target.x = e.clientX - r.left; target.y = e.clientY - r.top;
    };
    const drawPlane = () => {
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.a);
      g.scale(0.62, 0.62);
      const poly = (pts, c) => {
        g.fillStyle = c;
        g.beginPath();
        pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
        g.closePath();
        g.fill();
      };
      // Sayap utama
      poly([[10, -5], [-10, -38], [-20, -38], [-8, -5]], '#c9ccf0');
      poly([[10, 5], [-10, 38], [-20, 38], [-8, 5]], '#b4b8e4');
      // Mesin jet di sayap
      g.fillStyle = '#ffd166';
      g.beginPath(); g.roundRect(-4, -22, 12, 5, 2.5); g.fill();
      g.beginPath(); g.roundRect(-4, 17, 12, 5, 2.5); g.fill();
      // Stabilizer ekor
      poly([[-26, -3], [-40, -16], [-45, -16], [-36, -3]], '#c9ccf0');
      poly([[-26, 3], [-40, 16], [-45, 16], [-36, 3]], '#b4b8e4');
      // Badan pesawat
      g.fillStyle = '#f2f4ff';
      g.beginPath();
      g.moveTo(46, 0);
      g.quadraticCurveTo(44, -7, 22, -7);
      g.lineTo(-30, -5);
      g.lineTo(-44, -2);
      g.lineTo(-44, 2);
      g.lineTo(-30, 5);
      g.lineTo(22, 7);
      g.quadraticCurveTo(44, 7, 46, 0);
      g.closePath();
      g.fill();
      // Kaca kokpit
      g.fillStyle = '#0b1230';
      g.beginPath();
      g.moveTo(39, 0);
      g.quadraticCurveTo(36, -3.5, 29, -3.5);
      g.lineTo(29, 3.5);
      g.quadraticCurveTo(36, 3.5, 39, 0);
      g.closePath();
      g.fill();
      // Aksen sirip ekor
      g.fillStyle = '#ffd166';
      g.fillRect(-43, -1.5, 13, 3);
      g.restore();
    };
    const tick = () => {
      t += 0.016;
      if (!hovering) { target.x = w * (0.5 + 0.38 * Math.sin(t * 0.6)); target.y = h * (0.45 + 0.28 * Math.sin(t * 1.1)); }
      const dx = target.x - p.x, dy = target.y - p.y;
      p.x += dx * 0.05; p.y += dy * 0.05;
      p.a += norm(Math.atan2(dy, dx) - p.a) * 0.1;
      trail.push({ x: p.x - Math.cos(p.a) * 24, y: p.y - Math.sin(p.a) * 24 }); if (trail.length > 46) trail.shift();
      g.clearRect(0, 0, w, h);
      trail.forEach((q, i) => { g.fillStyle = `rgba(255,235,190,${(i / trail.length) * 0.45})`; g.beginPath(); g.arc(q.x, q.y, (i / trail.length) * 4.5, 0, 6.3); g.fill(); });
      drawPlane();
      raf = requestAnimationFrame(tick);
    };
    resize(); addEventListener('resize', resize); addEventListener('pointermove', move);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 h-full w-full" />;
}
