import { certificates } from '../data/certificates';
import Reveal from './Reveal';
import Section from './Section';

function CertificateCard({ certificate, index }) {
  const { title, issuer, date, img, badge } = certificate;
  return (
    <Reveal delay={index * 80} className="group spot flex flex-col overflow-hidden rounded-2xl border border-line/10 bg-card/70 transition-colors hover:border-sec/30 hover:bg-card/90">
      <div className="flex items-start gap-4 p-5">
        <div className="flex-none grid min-h-12 min-w-12 place-items-center rounded-xl border border-sec/20 bg-sec/10 px-2 py-1.5 text-center text-[8px] font-bold uppercase leading-tight tracking-tight text-sec">
          {badge}
        </div>
        <div className="min-w-0 flex-auto overflow-hidden h-auto">
          <h3 className="font-display text-base font-semibold leading-snug break-words">{title}</h3>
          <p className="mt-1 text-sm break-words text-muted">{issuer} <span className="text-muted/50">·</span> <span className="font-mono text-xs text-muted/70">{date}</span></p>
        </div>
      </div>

      {img && (
        <div className="flex flex-1 items-center justify-center border-t border-line/10 bg-[#0a0f22] p-3">
          <img
            src={img}
            alt={title}
            loading="lazy"
            className="h-full max-h-72 w-auto max-w-full object-contain"
          />
        </div>
      )}
    </Reveal>
  );
}

/** Each certificate is displayed inline as a clean, uniform card. */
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
