import { useEffect, useRef, useState } from 'react';

/**
 * Interactive 3D perspective tilt + specular light tracking for desktop cards.
 * Safely skips tilt calculations on touch/coarse-pointer devices for smooth scrolling.
 */
export const handleCardTiltMove = (e) => {
  if (typeof window === 'undefined') return;
  if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;

  const rotateY = (px - 0.5) * 11; // -5.5deg to +5.5deg
  const rotateX = (0.5 - py) * 10; // -5deg to +5deg

  el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
  el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
  el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
};

export const handleCardTiltLeave = (e) => {
  const el = e.currentTarget;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
  el.style.setProperty('--mx', '50%');
  el.style.setProperty('--my', '50%');
};

/**
 * Hook that observes when a section enters the viewport to trigger smooth reveal animations.
 */
export const useScrollReveal = (threshold = 0.08) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};
