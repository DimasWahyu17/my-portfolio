import { certificates } from '../data/certificates';
import Reveal from './Reveal';
import Section from './Section';

function CertificateCard({ certificate, index }) {
  const { title, issuer, date, desc, img, pdf, badge } = certificate;
  return (
    <Reveal delay={index * 80} className="group spot flex flex-col rounded-2xl border border-line/10 bg-card/70 p-5 transition-colors hover:border-sec/30 hover:bg-card/90">
      <div className="flex items-start gap-4">
        <div className="flex-none grid h-14 w-14 place-items-center rounded-xl border border-sec/20 bg-sec/10 px-2 text-center text-[10px] font-bold uppercase leading-tight tracking-wider text-sec">
          {badge}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-semibold leading-snug">{title}</h3>
          <p className="mt-1 text-sm text-muted">{issuer}</p>
          <p className="mt-0.5 font-mono text-xs text-muted/70">{date}</p>
          {desc && <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>}
        </div>
      </div>

      {img && (
        <div className="relative mt-4 overflow-hidden rounded-lg border border-line/10 bg-[#0a0f22]">
          <img
            src={img}
            alt={title}
            loading="lazy"
            className="h-56 w-full object-contain p-2"
          />
        </div>
      )}

      {pdf && (
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex flex-none items-center gap-2 text-xs font-semibold text-sec hover:underline"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="M7 10l5 5 5-5" />
            <path d="M12 15V3" />
          </svg>
          Download PDF
        </a>
      )}
    </Reveal>
  );
}

/** Each certificate is visible inline; previews are crisp PNGs of the PDFs. */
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
