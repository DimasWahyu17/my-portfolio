import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import Chip from './Chip';
import Reveal from './Reveal';
import Section from './Section';

const CATEGORIES = ['All', ...new Set(projects.map((p) => p.category))];

/** Modal preview for project images with multi-image navigation and keyboard control. */
function ImageModal({ state, onClose, onChange }) {
  const project = state?.project;
  const idx = state?.idx ?? 0;
  const images = project?.images ?? [];

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1 && e.key === 'ArrowRight') onChange((idx + 1) % images.length);
      if (images.length > 1 && e.key === 'ArrowLeft') onChange((idx - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, idx, images.length, onClose, onChange]);

  if (!project || images.length === 0) return null;
  const current = images[idx] ?? images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${project.title}`}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line/20 bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-center bg-[#070c22]">
          <img
            src={current.src}
            alt={`${project.title} - ${current.label}`}
            loading="lazy"
            className="max-h-[72vh] w-full object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChange((idx - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-black/85"
                aria-label="Previous image"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => onChange((idx + 1) % images.length)}
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-black/85"
                aria-label="Next image"
              >
                ›
              </button>
              <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 font-mono text-xs text-white/90">
                {idx + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line/10 p-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.22em] text-sec">
              {project.category} · {current.label}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-fg">{project.title}</h3>
            {project.points?.[0] && (
              <p className="mt-1 max-w-2xl text-sm text-muted">{project.points[0]}</p>
            )}
          </div>
          {(project.kode || project.demo) && (
            <div className="flex gap-3">
              {project.kode && (
                <a
                  href={project.kode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost px-4 py-2 text-sm"
                >
                  Kode ↗
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-4 py-2 text-sm"
                >
                  {project.demo.includes('figma.com') ? 'Open in Figma ↗' : 'Demo ↗'}
                </a>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/65 text-white transition hover:bg-black/90"
          aria-label="Close preview"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

/** Project card styled as boarding pass with interactive gallery & TiltCard effect. */
function ProjectCard({ p, i, onOpenModal }) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = p.images ?? [];
  const hasImages = images.length > 0;
  const current = images[imgIdx] ?? images[0];
  const isContain = p.fit === 'contain';

  const prevImg = (e) => {
    e.stopPropagation();
    setImgIdx((v) => (v - 1 + images.length) % images.length);
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setImgIdx((v) => (v + 1) % images.length);
  };

  return (
    <Reveal delay={i * 70} className="h-full">
      <div className="spot group flex h-full flex-col overflow-hidden rounded-2xl border border-line/15 bg-card/80 transition-all duration-300 ease-out hover:border-sec/40 hover:shadow-2xl">
        {hasImages && (
          <div
            onClick={() => onOpenModal(p, imgIdx)}
            className={`relative h-52 cursor-zoom-in overflow-hidden border-b border-line/10 ${
              isContain ? 'bg-gradient-to-b from-[#0f1a3d] to-[#080d22] p-2' : 'bg-[#080d22]'
            }`}
          >
            <img
                                      src={current.src}
                                      alt={`${p.title} - ${current.label}`}
                                      loading="lazy"
                                      decoding="async"
                                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                isContain ? 'object-contain' : 'object-cover object-center'
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25 opacity-75 transition-opacity group-hover:opacity-100" />

            <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-sm">
              {current.label}
            </span>

            <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/90 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              🔍 Perbesar
            </span>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImg}
                  aria-label="Previous photo"
                  className="absolute left-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:bg-sec hover:text-bg"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={nextImg}
                  aria-label="Next photo"
                  className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:bg-sec hover:text-bg"
                >
                  ›
                </button>
                <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-sm">
                  {images.map((im, idx) => (
                    <button
                      key={im.label}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setImgIdx(idx);
                      }}
                      aria-label={`Select ${im.label}`}
                      className={`h-2 rounded-full transition-all ${
                        imgIdx === idx ? 'w-5 bg-sec' : 'w-2 bg-white/45 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="flex flex-1">
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.25em] text-sec">
                {p.category} · {p.periode || 'Project'}
              </p>
              <h3 className="mt-2.5 font-display text-xl font-bold leading-snug transition-colors group-hover:text-sec">
                {p.title}
              </h3>
              {p.tags?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2" aria-label="Project tags">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {p.points?.length > 0 ? (
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : (
                p.desc && <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
              )}
              {p.tech.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Chip key={t} name={t} />
                  ))}
                </div>
              )}
            </div>

            {(p.kode || p.demo || hasImages) && (
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line/10 pt-3 text-sm font-bold text-sec">
                {p.kode && (
                  <a href={p.kode} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Kode ↗
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="hover:underline">
                   {p.demo.includes('figma.com') ? 'Figma Prototype ↗' : 'Demo ↗'}
                  </a>
                )}
                {hasImages && (
                  <button
                    type="button"
                    onClick={() => onOpenModal(p, imgIdx)}
                    className="ml-auto font-mono text-xs uppercase tracking-wider text-muted transition hover:text-sec"
                  >
                    {images.length > 1 ? `View ${images.length} photos ↗` : 'View photo ↗'}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex w-14 flex-none flex-col items-center justify-between gap-3 border-l-2 border-dashed border-line/25 bg-sec/10 py-4 font-mono text-[10px] uppercase text-sec sm:w-16">
            <span className="[writing-mode:vertical-rl]">{p.periode || 'Project'}</span>
            <span
              className="h-10 w-6 opacity-60"
              style={{ background: 'repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 5px)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/** Each project displayed as boarding pass + interactive preview. */
export default function Projects() {
  const [cat, setCat] = useState('All');
  const [modalState, setModalState] = useState(null);
  const shown = projects.filter((p) => cat === 'All' || p.category === cat);

  return (
    <Section id="projects" eyebrow="Projects" title="Projects">
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {CATEGORIES.map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                cat === c
                  ? 'scale-105 border-sec bg-sec text-bg shadow-lg shadow-sec/20'
                  : 'border-line/20 hover:border-line/40 hover:bg-line/10'
              }`}
            >
              <span>{c}</span>
              <span className={`rounded px-1.5 py-0.5 text-[10px] ${cat === c ? 'bg-bg/20 text-bg' : 'bg-line/10 text-muted'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {shown.map((p, i) => (
          <ProjectCard
            key={p.title}
            p={p}
            i={i}
            onOpenModal={(project, idx) => setModalState({ project, idx })}
          />
        ))}
      </div>

      <ImageModal
        state={modalState}
        onClose={() => setModalState(null)}
        onChange={(idx) => setModalState((prev) => (prev ? { ...prev, idx } : null))}
      />
    </Section>
  );
}
