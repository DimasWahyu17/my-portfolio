import { experience } from '../data/experience';
import Reveal from './Reveal';
import Section from './Section';

function PointText({ text }) {
  const idx = text.indexOf(':');
  if (idx === -1) return text;
  return (
    <>
      <strong className="text-fg">{text.slice(0, idx + 1)}</strong>
      {text.slice(idx + 1)}
    </>
  );
}

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Work Experience" title="Work experience">
      <ol className="relative space-y-6 border-l border-line/15 pl-7">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.role} delay={i * 100} className="relative">
            <span className="absolute -left-[2.15rem] top-6 h-3 w-3 rounded-full bg-sec ring-4 ring-[#0b1230]" />
            <div className="glass spot p-6">
              <p className="text-sm font-semibold text-sec">{e.period}</p>
              <h3 className="mt-1 font-display text-xl font-bold">{e.role}</h3>
              <p className="text-fg/90">{e.org}</p>
              {e.location && <p className="text-sm italic text-muted">{e.location}</p>}
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
                {e.points.map((p) => (
                  <li key={p}>
                    <PointText text={p} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
