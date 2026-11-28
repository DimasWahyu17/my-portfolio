/** Ikon pesawat terbang sungguhan (hidung menghadap kanan). */
export default function Plane({ className = '' }) {
  return (
    <svg viewBox="-56 -48 116 96" className={className} aria-hidden="true">
      {/* Sayap utama */}
      <path d="M12,-6 L-12,-42 L-22,-42 L-8,-5 Z" fill="#c9ccf0" />
      <path d="M12,6 L-12,42 L-22,42 L-8,5 Z" fill="#b4b8e4" />
      {/* Mesin jet di bawah/tengah sayap */}
      <rect x="-5" y="-24" width="13" height="6" rx="3" fill="#ffd166" />
      <rect x="-5" y="18" width="13" height="6" rx="3" fill="#ffd166" />
      {/* Stabilizer ekor */}
      <path d="M-32,-3 L-47,-18 L-52,-18 L-42,-3 Z" fill="#c9ccf0" />
      <path d="M-32,3 L-47,18 L-52,18 L-42,3 Z" fill="#b4b8e4" />
      {/* Badan pesawat (fuselage) */}
      <path d="M54,0 C54,-5 42,-8 28,-8 L-34,-6 L-50,-2 L-50,2 L-34,6 L28,8 C42,8 54,5 54,0 Z" fill="#f2f4ff" />
      {/* Kaca kokpit */}
      <path d="M46,0 C44,-3.2 38,-4.5 34,-4.5 L34,4.5 C38,4.5 44,3.2 46,0 Z" fill="#0b1230" opacity="0.85" />
      {/* Sirip ekor vertikal */}
      <rect x="-48" y="-1.5" width="14" height="3" rx="1.5" fill="#ffd166" />
    </svg>
  );
}
