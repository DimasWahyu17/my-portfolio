import { gmailComposeUrl, profile } from '../data/profile';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { skillGroups, softSkills } from '../data/skills';
import { certificates } from '../data/certificates';
import Chip from './Chip';
import TechIcon from './TechIcon';

const P = ({ children }) => <p className="mb-3 leading-relaxed text-muted">{children}</p>;
const Item = ({ title, sub, children }) => (
  <div className="mb-3 rounded-2xl border border-line/10 bg-fg/5 p-3">
    <p className="font-semibold leading-snug">{title}</p>
    {sub && <p className="text-xs text-muted">{sub}</p>}
    {children}
  </div>
);
const LinkBtn = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-bg">
    {children}
  </a>
);

/** Card content when the plane lands on an island (uses the same data as the main page). */
const VIEWS = {
  about: () => (
    <>
      {profile.about.map((t) => <P key={t}>{t}</P>)}
      <Item title={`${profile.education.degree} - ${profile.education.school}`} sub={`${profile.education.period} · GPA ${profile.education.gpa}`}>
        <p className="mt-1 text-xs text-muted">{profile.education.location}</p>
      </Item>
      <div className="flex flex-wrap gap-2">
        <LinkBtn href={profile.github}><TechIcon name="GitHub" />GitHub</LinkBtn>
        <LinkBtn href={profile.linkedin}><TechIcon name="LinkedIn" />LinkedIn</LinkBtn>
      </div>
    </>
  ),
  experience: () => experience.map((e) => (
    <Item key={e.role} title={e.role} sub={`${e.org} · ${e.period}`}>
      {e.location && <p className="mt-0.5 text-xs italic text-muted">{e.location}</p>}
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
        {e.points.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </Item>
  )),
  projects: () => projects.map((p) => (
    <Item key={p.title} title={p.title} sub={`${p.category}${p.periode ? ` · ${p.periode}` : ''}`}>
      {p.points?.length > 0 ? (
        <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
      ) : (
        p.desc && <p className="mt-1 text-sm text-muted">{p.desc}</p>
      )}
      {p.tech.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.tech.map((t) => <Chip key={t} name={t} />)}
        </div>
      )}
    </Item>
  )),
  achievements: () => profile.achievements.map((a) => (
    <Item key={a.title} title={a.title} sub={a.period}>
      <p className="mt-1 text-sm italic text-muted">{a.role}</p>
    </Item>
  )),
  skills: () => (
    <>
      {skillGroups.map((g) => (
        <div key={g.title} className="mb-3">
          <p className="mb-1.5 text-sm font-semibold">{g.title}</p>
          <div className="flex flex-wrap gap-1.5">{g.items.map((t) => <Chip key={t} name={t} />)}</div>
        </div>
      ))}
      <div className="mb-2">
        <p className="mb-1.5 text-sm font-semibold">Soft Skills</p>
        <div className="flex flex-wrap gap-1.5">{softSkills.map((s) => <span key={s} className="chip text-xs text-muted">{s}</span>)}</div>
      </div>
    </>
  ),
  certifications: () => certificates.map((c) => (
    <Item key={c.title} title={c.title} sub={`${c.issuer} · ${c.date}`}>
      {c.desc && <p className="mt-1 text-sm text-muted">{c.desc}</p>}
    </Item>
  )),
  contact: () => (
    <>
      <P>Looking for opportunities as a Web Developer, Mobile Developer, or Fullstack Developer.</P>
      <P>{profile.address} · Phone: {profile.phone}</P>
      <P>Email: {profile.email}</P>
      <div className="flex flex-wrap gap-2">
        <LinkBtn href={gmailComposeUrl}>✉ Open Gmail</LinkBtn>
        <LinkBtn href={profile.github}><TechIcon name="GitHub" />GitHub</LinkBtn>
        <LinkBtn href={profile.linkedin}><TechIcon name="LinkedIn" />LinkedIn</LinkBtn>
      </div>
    </>
  ),
};

export default function StationCard({ station, onContinue }) {
  const View = VIEWS[station.id];
  return (
    <div
      className="glass fixed inset-x-3 bottom-[84px] z-10 max-h-[42dvh] overflow-auto border-2 p-5 shadow-2xl md:inset-x-auto md:bottom-auto md:right-5 md:top-1/2 md:max-h-[64vh] md:w-96 md:-translate-y-1/2"
      style={{ borderColor: station.color, touchAction: 'pan-y' }}
      role="region"
      aria-live="polite"
    >
      <p className="text-xs font-bold uppercase tracking-widest" style={{ color: station.color }}>
        Landed at · {station.label}
      </p>
      <div className="mt-3">{View && <View />}</div>
      <button
        onClick={onContinue}
        className="sticky bottom-0 mt-2 w-full rounded-full py-3 font-bold text-[#0b1230]"
        style={{ background: station.color }}
      >
        Continue flying ✈
      </button>
    </div>
  );
}
