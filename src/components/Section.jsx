import { STATIONS } from '../game/stations';
import Reveal from './Reveal';
import { SplitText } from './Parallax';

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

/** Bagian halaman. Warna dan nomor diambil dari "pulau" yang sama di mode pesawat. */
export default function Section({ id, eyebrow, title, children }) {
  const i = STATIONS.findIndex((s) => s.id === id);
  return (
    <section id={id} style={{ '--c': rgb(STATIONS[i].color) }} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[.25em] text-sec">{eyebrow}</p>
        <SplitText
          text={title}
          className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-6xl"
          as="h2"
        />
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
