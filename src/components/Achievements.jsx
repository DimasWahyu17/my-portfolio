import { profile } from '../data/profile';
import Reveal from './Reveal';
import Section from './Section';

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Achievements">
      <div className="grid gap-4">
        {profile.achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 80} className="glass spot flex flex-wrap items-center justify-between gap-4 p-7">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sec">{item.period}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{item.title}</h3>
              <p className="mt-1 italic text-muted">{item.role}</p>
            </div>
            <span className="chip border-sec/40 bg-sec/10 font-mono text-xs font-bold uppercase tracking-wider text-sec">
              ✓ Registered HKI
            </span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
