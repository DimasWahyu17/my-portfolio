import { profile } from '../data/profile';
import Reveal from './Reveal';
import Section from './Section';

export default function About() {
  const { education: ed } = profile;
  return (
    <Section id="about" eyebrow="Summary" title="About me">
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className="glass spot p-7 md:col-span-2">
          {profile.about.map((t) => (
            <p key={t} className="mb-4 text-lg leading-relaxed text-muted last:mb-0">
              {t}
            </p>
          ))}
        </Reveal>
        <Reveal delay={100} className="glass spot p-7">
          <p className="text-sm font-semibold uppercase tracking-widest text-sec">Education</p>
          <p className="mt-3 font-display text-2xl font-bold">{ed.degree}</p>
          <p className="mt-1 font-medium text-fg">{ed.school}</p>
          <p className="mt-1 text-sm text-muted">{ed.location}</p>
          <p className="mt-4 text-sm text-muted">
            GPA <b className="text-fg">{ed.gpa}</b> · {ed.period}
          </p>
        </Reveal>
        <Reveal delay={150} className="glass spot flex flex-wrap items-center gap-3 p-6 md:col-span-2">
          <span className="font-semibold">Looking for a career as:</span>
          {profile.looking.map((r) => (
            <span key={r} className="chip">{r}</span>
          ))}
        </Reveal>
        <Reveal delay={200} className="glass spot p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-sec">Languages</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {profile.languages.map((lang) => (
              <li key={lang.name}>
                <b className="text-fg">{lang.name}:</b> {lang.level}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
