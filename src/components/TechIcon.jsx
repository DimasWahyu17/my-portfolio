import { ICONS } from '../data/icons';

/** Ikon brand teknologi. Ikon yang gelap otomatis mengikuti warna tema. */
export default function TechIcon({ name, className = 'h-4 w-4' }) {
  const icon = ICONS[name];
  if (!icon) return null;
  const light = icon[1].toUpperCase() === '#F2F4FF';
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} ${light ? 'text-fg' : ''}`} style={light ? undefined : { color: icon[1] }}>
      <path fill="currentColor" d={icon[0]} />
    </svg>
  );
}
