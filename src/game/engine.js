import { STATIONS, ROUTE, WORLD } from './stations';
import { createAudio } from './audio';
import { createPlane3D } from './plane3d';

const { w: WW, h: WH } = WORLD;
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const mod = (a, b) => ((a % b) + b) % b;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/**
 * Mesin permainan pesawat (tanpa React): fisika, gambar, input, mendarat, tur.
 * React hanya menerima kejadian lewat callback dan memanggil API yang dikembalikan.
 */
export function createEngine({ canvas, canvas3d, onDock, onUndock, onVisit, onTour, onExit }) {
  const g = canvas.getContext('2d');
  const audio = createAudio();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- state ----
  const P = { x: 1250, y: 470, a: Math.PI / 2, v: 0, bank: 0 };
  const cam = { x: P.x, y: P.y };
  const trail = [], ripples = [], visited = new Set(), keys = {};
  let w = 0, h = 0, dpr = 1, Z = 1, ptr = null, ptrT = 0, auto = null;
  let docked = null, ignore = null, th = 0, rr = 0;
  let spd = 0.6, boosting = false, tour = false, tourI = 0, raf = 0, last = performance.now(), p3 = null, destroyed = false;

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 150 }, () => ({ x: rnd(), y: rnd(), r: rnd() * 1.6 + 0.3, p: rnd() * 0.2 + 0.05, t: rnd() * 6 }));
  const clouds = Array.from({ length: 16 }, () => ({ x: rnd(), y: rnd(), s: rnd() * 70 + 50, p: rnd() * 0.35 + 0.35 }));

  createPlane3D(canvas3d).then((x) => { if (destroyed) { x?.dispose(); return; } p3 = x; p3?.resize(w, h, dpr); });

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
    Z = clamp(Math.min(w, h) / 720, 0.62, 1);
    canvas.width = w * dpr; canvas.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    p3?.resize(w, h, dpr);
  }
  const hit = (x, y) => {
    const wx = (x - w / 2) / Z + cam.x, wy = (y - h / 2) / Z + cam.y;
    return STATIONS.find((s) => Math.hypot(s.x - wx, s.y - wy) < 120);
  };

  // ---- mendarat & tur ----
  function setTour(on) { tour = on; onTour(on); }
  function dock(s) {
    docked = s; auto = null;
    th = Math.atan2(P.y - s.y, P.x - s.x); rr = Math.hypot(P.x - s.x, P.y - s.y);
    ripples.push({ x: s.x, y: s.y, r: 90, c: s.color });
    audio.chime(STATIONS.indexOf(s));
    if (!visited.has(s.id)) {
      visited.add(s.id); onVisit(visited.size);
      if (visited.size === STATIONS.length) for (let i = 0; i < 4; i++) ripples.push({ x: s.x, y: s.y, r: 90 - i * 25, c: s.color });
    }
    onDock(s.id);
  }
  function undock() {
    if (!docked) return;
    ignore = docked; P.a = th + Math.PI / 2; P.v = 110 * spd; docked = null; onUndock();
    if (tour) { tourI = ROUTE.indexOf(ignore) + 1; if (tourI < ROUTE.length) auto = ROUTE[tourI]; else setTour(false); }
  }
  function startTour() {
    if (docked) { tour = false; undock(); }
    setTour(true); tourI = 0; auto = ROUTE[0]; ptr = null;
  }
  function flyTo(id) {
    const s = STATIONS.find((x) => x.id === id); if (!s) return;
    audio.init(); if (docked) undock(); if (tour) setTour(false); auto = s; ptr = null;
  }

  // ---- fisika ----
  function step(dt) {
    const kb = keys.arrowleft || keys.arrowright || keys.arrowup || keys.arrowdown || keys.a || keys.d || keys.w || keys.s;
    if (docked) {
      th += 0.8 * dt; rr += (88 - rr) * Math.min(1, dt * 3);
      P.x = docked.x + Math.cos(th) * rr; P.y = docked.y + Math.sin(th) * rr;
      P.a = th + Math.PI / 2; P.v = 70; P.bank += (0.45 - P.bank) * Math.min(1, dt * 6);
    } else {
      const TR = spd < 1 ? 2.6 : 3.4;
      let turn = 0, target = null, sp = 0;
      if (kb) {
        turn = ((keys.arrowright || keys.d) ? 1 : 0) - ((keys.arrowleft || keys.a) ? 1 : 0);
        sp = (keys.arrowdown || keys.s) ? 120 : (keys.arrowup || keys.w) ? 460 : 280; P.a += turn * TR * dt;
      } else if (auto) {
        target = Math.atan2(auto.y - P.y, auto.x - P.x); sp = Math.hypot(auto.x - P.x, auto.y - P.y) < 200 ? 120 : 420;
      } else if (ptr && performance.now() - ptrT < 4000) {
        const wx = (ptr.x - w / 2) / Z + cam.x, wy = (ptr.y - h / 2) / Z + cam.y;
        target = Math.atan2(wy - P.y, wx - P.x); sp = Math.min(520, 60 + Math.hypot(wx - P.x, wy - P.y) * 1.4);
      } else sp = 180;
      sp *= spd * ((keys[' '] || boosting) ? 1.8 : 1);
      if (target !== null) { const m = TR * dt, t = clamp(norm(target - P.a), -m, m); P.a += t; turn = t / m; }
      const m = 140;
      if (P.x < m || P.x > WW - m || P.y < m || P.y > WH - m) P.a += clamp(norm(Math.atan2(WH / 2 - P.y, WW / 2 - P.x) - P.a), -4 * dt, 4 * dt);
      P.v += (sp - P.v) * Math.min(1, dt * 2.5);
      P.x += Math.cos(P.a) * P.v * dt; P.y += Math.sin(P.a) * P.v * dt;
      P.bank += (turn - P.bank) * Math.min(1, dt * 8);
    }
    let cx = P.x, cy = P.y;
    if (docked) { cx = docked.x + (w > 640 ? Math.min(180, w * 0.1) : 0) / Z; cy = docked.y + (w <= 640 ? h * 0.18 : 0) / Z; }
    cam.x += (cx - cam.x) * Math.min(1, dt * 4); cam.y += (cy - cam.y) * Math.min(1, dt * 4);
    trail.push({ x: P.x - Math.cos(P.a) * 16, y: P.y - Math.sin(P.a) * 16, l: 1 });
    trail.forEach((q) => { q.l -= dt * 0.7; }); while (trail.length && trail[0].l <= 0) trail.shift();
    ripples.forEach((r) => { r.r += dt * 320; }); while (ripples.length && ripples[0].r > 420) ripples.shift();
    if (!docked) {
      const near = STATIONS.find((s) => Math.hypot(s.x - P.x, s.y - P.y) < 120);
      if (near && near !== ignore) dock(near);
      if (ignore && Math.hypot(ignore.x - P.x, ignore.y - P.y) > 180) ignore = null;
    }
  }

  // ---- gambar ----
  function drawPlane2D() {
    const sy = 1 - Math.abs(clamp(P.bank, -1, 1) * 0.45) * 0.4;
    g.save(); g.translate(P.x, P.y); g.rotate(P.a); g.scale(0.8, 0.8 * sy);
    const poly = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
    poly([[8, -4], [-8, -34], [-18, -34], [-6, -4]], '#c9ccf0');
    poly([[8, 4], [-8, 34], [-18, 34], [-6, 4]], '#b4b8e4');
    g.fillStyle = '#ffd166';
    g.fillRect(-4, -20, 10, 4.5);
    g.fillRect(-4, 15.5, 10, 4.5);
    poly([[-22, -2.5], [-34, -14], [-39, -14], [-31, -2.5]], '#c9ccf0');
    poly([[-22, 2.5], [-34, 14], [-39, 14], [-31, 2.5]], '#b4b8e4');
    poly([[38, 0], [22, -6], [-28, -4.5], [-38, -2], [-38, 2], [-28, 4.5], [22, 6]], '#f2f4ff');
    poly([[33, 0], [26, -3], [26, 3]], '#0b1230');
    g.fillStyle = '#ffd166';
    g.fillRect(-37, -1.5, 11, 3);
    g.restore();
  }
  function draw(t) {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#14264d'); gr.addColorStop(0.7, '#3d4a8a'); gr.addColorStop(1, '#8b6caf');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const TW = w + 240, TH = h + 240;
    stars.forEach((s) => {
      const x = mod(s.x * TW - cam.x * s.p, TW) - 120, y = mod(s.y * TH - cam.y * s.p, TH) - 120;
      g.globalAlpha = reduced ? 0.7 : 0.4 + 0.5 * Math.sin(t / 700 + s.t) ** 2; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, s.r, 0, 6.3); g.fill();
    });
    g.globalAlpha = 1;
    clouds.forEach((c) => {
      const x = mod(c.x * (TW + 300) - cam.x * c.p, TW + 300) - 250, y = mod(c.y * (TH + 300) - cam.y * c.p, TH + 300) - 250;
      g.fillStyle = 'rgba(190,180,255,.11)';
      [[0, 0, 1], [0.8, 0.2, 0.75], [-0.8, 0.25, 0.7], [0.3, -0.3, 0.6]].forEach(([dx, dy, k]) => { g.beginPath(); g.ellipse(x + dx * c.s, y + dy * c.s, c.s * k * 1.3, c.s * k * 0.6, 0, 0, 6.3); g.fill(); });
    });

    g.save(); g.translate(w / 2, h / 2); g.scale(Z, Z); g.translate(-cam.x, -cam.y);
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.setLineDash([8, 12]); g.lineWidth = 2; g.strokeRect(60, 60, WW - 120, WH - 120); g.setLineDash([]);
    ROUTE.forEach((a, i) => {
      const b = ROUTE[(i + 1) % ROUTE.length], both = visited.has(a.id) && visited.has(b.id);
      g.strokeStyle = both ? 'rgba(255,209,102,.55)' : 'rgba(255,255,255,.28)'; g.lineWidth = both ? 3 : 2;
      g.setLineDash([4, 14]); g.lineDashOffset = reduced ? 0 : -t / 40;
      g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo((a.x + b.x) / 2 - (b.y - a.y) * 0.12, (a.y + b.y) / 2 + (b.x - a.x) * 0.12, b.x, b.y); g.stroke(); g.setLineDash([]);
    });
    STATIONS.forEach((s) => {
      const on = s === docked, pulse = Math.sin(t / 500 + s.x) * 6;
      g.fillStyle = `${s.color}35`; g.beginPath(); g.arc(s.x, s.y, 110 + pulse + (on ? 20 : 0), 0, 6.3); g.fill();
      g.strokeStyle = s.color; g.lineWidth = on ? 4 : 2.5; g.setLineDash([10, 10]); g.lineDashOffset = -t / 60;
      g.beginPath(); g.arc(s.x, s.y, 90, 0, 6.3); g.stroke(); g.setLineDash([]);
      g.fillStyle = s.color; g.beginPath(); g.arc(s.x, s.y, 16, 0, 6.3); g.fill();
      g.font = `800 ${Math.round(26 * Math.max(1, 0.8 / Z))}px "Bricolage Grotesque", sans-serif`; g.textAlign = 'center';
      const label = s.label + (visited.has(s.id) ? ' ✓' : '');
      g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = '#0b1230'; g.strokeText(label, s.x, s.y - 128);
      g.fillStyle = '#f2f4ff'; g.fillText(label, s.x, s.y - 128);
    });
    ripples.forEach((r) => { g.globalAlpha = Math.max(0, 1 - (r.r - 90) / 330); g.strokeStyle = r.c; g.lineWidth = 4; g.beginPath(); g.arc(r.x, r.y, r.r, 0, 6.3); g.stroke(); });
    g.globalAlpha = 1;
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1], b = trail[i];
      g.strokeStyle = `rgba(255,235,190,${b.l * 0.55})`; g.lineWidth = 1 + b.l * 5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(P.x - 6, P.y + 22, 20, 6, 0, 0, 6.3); g.fill();
    if (!p3) drawPlane2D();
    g.restore();

    const mw = 120, mh = (mw * WH) / WW, mx = w - mw - 16, my = 16;
    g.fillStyle = 'rgba(14,19,50,.6)'; g.fillRect(mx, my, mw, mh);
    STATIONS.forEach((s) => { g.fillStyle = s.color; g.beginPath(); g.arc(mx + (s.x / WW) * mw, my + (s.y / WH) * mh, 3, 0, 6.3); g.fill(); });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(mx + (P.x / WW) * mw, my + (P.y / WH) * mh, 3.5, 0, 6.3); g.fill();
  }
  function loop(t) {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    step(dt); draw(t); audio.step(P.v / (520 * spd)); p3?.render(P, cam, Z, t);
    raf = requestAnimationFrame(loop);
  }

  // ---- input ----
  const onMove = (e) => {
    ptr = { x: e.clientX, y: e.clientY }; ptrT = performance.now();
    if (e.target === canvas) canvas.style.cursor = hit(e.clientX, e.clientY) ? 'pointer' : 'default';
  };
  const onDown = (e) => {
    audio.init();
    if (e.target !== canvas) return;
    const s = hit(e.clientX, e.clientY);
    if (docked) undock();
    if (tour) setTour(false);
    if (s) { auto = s; ptr = null; } else { auto = null; ptr = { x: e.clientX, y: e.clientY }; ptrT = performance.now(); }
  };
  const MOVE = ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'];
  const onKeyDown = (e) => {
    audio.init();
    const k = e.key.toLowerCase();
    if (k === 'escape') { if (docked) undock(); else onExit(); return; }
    if (k === ' ') { e.preventDefault(); keys[' '] = 1; return; }
    if (MOVE.includes(k)) { e.preventDefault(); if (docked) undock(); if (tour) setTour(false); auto = null; }
    keys[k] = 1;
  };
  const onKeyUp = (e) => { keys[e.key.toLowerCase()] = 0; };

  resize();
  draw(performance.now());
  addEventListener('resize', resize); addEventListener('pointermove', onMove); addEventListener('pointerdown', onDown);
  addEventListener('keydown', onKeyDown); addEventListener('keyup', onKeyUp);
  raf = requestAnimationFrame(loop);

  return {
    flyTo, undock, startTour,
    stopTour: () => { if (tour) setTour(false); auto = null; },
    boost: (on) => { boosting = on; },
    setSlow: (slow) => { spd = slow ? 0.6 : 1; },
    toggleMute: () => audio.toggleMute(),
    destroy() {
      destroyed = true; cancelAnimationFrame(raf);
      removeEventListener('resize', resize); removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown);
      removeEventListener('keydown', onKeyDown); removeEventListener('keyup', onKeyUp);
      audio.close(); p3?.dispose();
    },
  };
}
