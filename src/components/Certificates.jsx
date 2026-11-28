import { certificates } from '../data/certificates';
import Reveal from './Reveal';
import Section from './Section';

const TILT = [-8, 6, -4, 9];

function CertificateCard({ certificate, index }) {
  return (
    <Reveal delay={index * 80} className="spot flex items-center gap-5 rounded-2xl border border-line/10 bg-card/70 p-6">
      <div
        className="grid h-20 w-20 flex-none place-items-center rounded-full border-4 border-double border-sec text-center font-mono text-[10px] font-bold uppercase leading-tight text-sec"
        style={{ transform: `rotate(${TILT[index % 4]}deg)` }}
      >
        <span>{certificate.badge}<br />{certificate.date.slice(-4)}</span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-lg font-semibold leading-snug">{certificate.title}</h3>
        <p className="mt-1 text-sm text-muted">{certificate.issuer} · {certificate.date}</p>
        {certificate.desc && <p className="mt-2 text-sm text-muted">{certificate.desc}</p>}
        {certificate.img && (
          <iframe
            src={certificate.img}
            title={certificate.title}
            loading="lazy"
            className="mt-2 h-64 w-full rounded border border-line/10"
          />
        )}
      </div>
    </Reveal>
  );
}

/** Each certificate remains visible inline; PDFs use native lazy loading. */
export default function Certificates() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certifications">
      <div className="grid gap-4 md:grid-cols-2">
        {certificates.map((certificate, index) => (
          <CertificateCard key={certificate.title} certificate={certificate} index={index} />
        ))}
      </div>
    </Section>
  );
}
