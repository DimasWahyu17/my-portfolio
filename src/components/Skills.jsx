import { skillGroups, softSkills } from '../data/skills';
import Chip from './Chip';
import Reveal from './Reveal';
import Section from './Section';

const all = skillGroups.flatMap((g) => g.items);

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Core Skills" title="Core Skills">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 70} className="glass spot p-6">
            <h3 className="mb-4 font-display text-lg font-bold">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <Chip key={t} name={t} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="glass spot mt-4 p-6">
        <p className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-sec">Soft Skills</p>
        <div className="flex flex-wrap gap-2">
          {softSkills.map((s) => (
            <span key={s} className="chip text-muted">{s}</span>
          ))}
        </div>
      </Reveal>
      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-3">
          {[...all, ...all, ...all, ...all].map((t, i) => (
            <Chip key={i} name={t} />
          ))}
        </div>
      </div>
    </Section>
  );
}
