import { useEffect, useRef, useState } from 'react';

/**
 * Parallax scroll hook.
 * @param {Object} options
 * @param {number} options.speed - Kecepatan parallax (0.5 = setengah kecepatan scroll, 1.5 = 1.5x)
 * @param {boolean} options.horizontal - true = translasi X, false = translasi Y
 * @param {number} options.offset - Offset awal (px)
 * @returns {Object} { ref, style }
 */
export function useParallax({ speed = 0.3, horizontal = false, offset = 0 } = {}) {
  const ref = useRef(null);
  const [transform, setTransform] = useState('');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // Element visible when bottom > 0 and top < viewportHeight
      const visible = rect.bottom > 0 && rect.top < viewportHeight;
      if (!visible) return;

      // Progress 0..1 based on element center crossing viewport center
      const elCenter = rect.top + rect.height / 2;
      const vpCenter = viewportHeight / 2;
      const distance = elCenter - vpCenter;
      const maxDistance = viewportHeight / 2 + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, distance / maxDistance));

      const translate = progress * speed * 100 + offset; // px
      const value = horizontal ? `translateX(${translate}px)` : `translateY(${translate}px)`;
      setTransform(value);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed, horizontal, offset]);

  return { ref, style: { transform, willChange: 'transform' } };
}

/**
 * Mouse parallax hook — subtle 3D tilt following cursor.
 * @param {Object} options
 * @param {number} options.maxTilt - Max derajat rotasi (default 12)
 * @param {number} options.perspective - CSS perspective (default 1000)
 * @param {boolean} options.reverse - Invert direction
 * @returns {Object} { ref, style, onMouseMove, onMouseLeave }
 */
export function useMouseParallax({ maxTilt = 12, perspective = 1000, reverse = false } = {}) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);   // -1 .. 1
    const dy = (e.clientY - cy) / (rect.height / 2);  // -1 .. 1
    const rx = (reverse ? -dy : dy) * maxTilt;
    const ry = (reverse ? dx : -dx) * maxTilt;
    setStyle({
      transform: `perspective(${perspective}px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`,
      transformStyle: 'preserve-3d',
      willChange: 'transform',
    });
  };

  const onMouseLeave = () => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`,
      transformStyle: 'preserve-3d',
      willChange: 'transform',
    });
  };

  return { ref, style, onMouseMove, onMouseLeave };
}

/**
 * Scroll progress untuk section tertentu (0..1).
 * Berguna untuk progress bar per section, animasi berbasis scroll, dsb.
 */
export function useSectionProgress(sectionId, { rootMargin = '-20% 0px -70% 0px' } = {}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const ratio = entry.intersectionRatio;
            setProgress(ratio);
          }
        });
      },
      { rootMargin, threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
    );

    io.observe(section);
    return () => io.disconnect();
  }, [sectionId, rootMargin]);

  return progress;
}