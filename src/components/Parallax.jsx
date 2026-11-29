import { useEffect, useRef, useState } from 'react';
import { useParallax, useMouseParallax } from '../hooks/useParallax';

/**
 * Card dengan 3D tilt + mouse parallax effect.
 * Cursor mengikuti gerakan untuk efek premium.
 */
export function TiltCard({ children, className = '', maxTilt = 12, reverse = false, ...props }) {
  const { ref, style, onMouseMove, onMouseLeave } = useMouseParallax({ maxTilt, reverse });
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      ref={ref}
      onMouseMove={(e) => { onMouseMove(e); setIsHovering(true); }}
      onMouseLeave={() => { onMouseLeave(); setIsHovering(false); }}
      style={{ ...style, transition: isHovering ? 'none' : 'transform 0.5s ease' }}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Card dengan staggered reveal — muncul berurutan saat masuk viewport.
 */
export function StaggeredCard({ index = 0, delay = 100, children, className = '', ...props }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * delay);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [index, delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease ${index * delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * delay}ms`,
        willChange: 'opacity, transform',
      }}
      className={className}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Layer dengan gerak parallax berbasis scroll.
 * speed > 0 -> bergerak lebih cepat/berlawanan dari scroll; speed < 0 -> lebih lambat.
 */
export function ParallaxLayer({ as: Tag = 'div', speed = 0.25, horizontal = false, offset = 0, className = '', style, children }) {
  const { ref, style: pStyle } = useParallax({ speed, horizontal, offset });
  return (
    <Tag ref={ref} style={{ ...pStyle, ...style }} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Gambar dengan gerak parallax berbasis scroll.
 */
export function ParallaxImage({ src, alt = '', className = '', speed = 0.25, ...props }) {
  const { ref, style } = useParallax({ speed, horizontal: false, offset: 0 });
  return (
    <div ref={ref} style={style} className={`relative overflow-hidden ${className}`} {...props}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

/**
 * Text split animation — teks muncul per kata dengan delay.
 */
export function SplitText({ text, className = '', delay = 80, as: Tag = 'span' }) {
  const words = text.split(' ');
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: 'inline', // changed from 'inline-block'
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: `opacity 0.5s ease ${i * delay}ms, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * delay}ms`,
          }}
        >
          {word}{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
