import { useState } from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import Section from './Section';
import TechIcon from './TechIcon';

const fieldClass = 'mt-2 w-full rounded-xl border border-line/15 bg-[#080d22] px-4 py-3 text-fg placeholder:text-muted/60 outline-none transition focus:border-sec focus:ring-2 focus:ring-sec/20';

function DetailIcon({ type }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      {type === 'location' && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
      {type === 'email' && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
      {type === 'phone' && <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />}
    </svg>
  );
}

const detailIconClasses = {
  location: 'border-accent/25 bg-accent/10 text-accent',
  email: 'border-sec/25 bg-sec/10 text-sec',
  phone: 'border-sky-300/25 bg-sky-300/10 text-sky-200',
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState('idle'); // idle | sending | success | error

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* Clipboard can be unavailable outside a secure context. */ }
  };

  const details = [
    { label: 'Based in', value: profile.address, icon: 'location' },
    { label: 'Email', value: profile.email, icon: 'email', copyable: true },
    { label: 'Phone', value: profile.phone, icon: 'phone', href: `tel:${profile.phone}` },
  ];

  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/' + profile.email;

  const sendMessage = async (event) => {
    event.preventDefault();
    setFormState('sending');
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('senderEmail') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      _subject: 'Portfolio Contact',
      _replyto: formData.get('senderEmail'),
    };

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setFormState('success');
        form.reset();
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="glass spot p-7 md:p-9">
          <p className="font-mono text-xs uppercase tracking-[.2em] text-sec">Open to opportunities</p>
          <h3 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            Let’s start a conversation.
          </h3>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            I’m looking for opportunities in web, mobile, and fullstack development. Have a project or want to connect? Send me a message.
          </p>

          <div className="mt-8 space-y-3">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-center gap-4 rounded-xl border border-line/10 bg-line/[0.03] p-4">
                <span className={`grid h-11 w-11 flex-none place-items-center rounded-xl border ${detailIconClasses[detail.icon]}`}>
                  <DetailIcon type={detail.icon} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-muted">{detail.label}</p>
                  {detail.href ? (
                    <a href={detail.href} className="mt-1 inline-block font-semibold text-fg underline-offset-4 hover:text-sec hover:underline">{detail.value}</a>
                  ) : (
                    <p className="mt-1 break-all font-semibold text-fg">{detail.value}</p>
                  )}
                </div>
                {detail.copyable && (
                  <button type="button" onClick={copy} className="flex-none text-xs font-semibold text-sec underline-offset-4 hover:underline">
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2"><TechIcon name="LinkedIn" className="h-5 w-5" />LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2"><TechIcon name="GitHub" className="h-5 w-5" />GitHub</a>
            {profile.cv && <a href={profile.cv} download className="btn-ghost px-4 py-2">⬇ CV</a>}
          </div>
        </Reveal>

        <Reveal delay={100} className="spot rounded-2xl border border-accent/20 bg-[#0e1538]/90 p-7 shadow-2xl shadow-black/20 md:p-9">
          <div className="mb-7 flex items-center justify-between gap-4 border-b border-line/10 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">Message desk</p>
              <h3 className="mt-2 font-display text-2xl font-bold">Send a note</h3>
            </div>
            <span className="grid h-12 w-12 flex-none place-items-center rounded-xl border border-sec/30 bg-sec/10 text-2xl text-sec" aria-hidden="true">✉</span>
          </div>

          <form onSubmit={sendMessage}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-fg" htmlFor="contact-name">
                Name
                <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={100} className={fieldClass} />
              </label>
              <label className="text-sm font-semibold text-fg" htmlFor="contact-email">
                Email
                <input id="contact-email" name="senderEmail" type="email" autoComplete="email" required maxLength={254} className={fieldClass} />
              </label>
            </div>
            <label className="mt-5 block text-sm font-semibold text-fg" htmlFor="contact-message">
              Message
              <textarea id="contact-message" name="message" required minLength={5} maxLength={3000} rows={6} className={`${fieldClass} resize-y`} />
            </label>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="submit"
                disabled={formState === 'sending'}
                className="btn-primary w-full justify-center rounded-xl transition-opacity disabled:opacity-50"
              >
                {formState === 'sending' ? (
                  <>Mengirim… <span aria-hidden="true">⏳</span></>
                ) : formState === 'success' ? (
                  <>Terkirim! <span aria-hidden="true">✓</span></>
                ) : (
                  <>Send Message <span aria-hidden="true">→</span></>
                )}
              </button>
              {formState === 'error' && (
                <p className="text-xs text-red-400 text-center">
                  Gagal mengirim. Silakan coba lagi atau kirim langsung ke {profile.email}
                </p>
              )}
              {formState === 'idle' && (
                <p className="mt-3 text-xs leading-relaxed text-muted text-center">
                  Pesan dikirim melalui FormSubmit ke {profile.email}. Email pertama butuh konfirmasi sekali — periksa email dan klik tautan "Activate Form" untuk mengaktifkan form.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
