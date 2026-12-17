'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Animated KPI counter. Server-renders the final value in HTML for SEO and zero CLS,
 * animates once on viewport entry, and respects prefers-reduced-motion / Save-Data.
 */
export default function Counter({ target, suffix = '', prefix = '' }) {
  const [displayValue, setDisplayValue] = useState(target);
  const elRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimatedRef.current) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData === true);
    let userPaused = false;
    try {
      userPaused = window.localStorage.getItem('maktub_pause_animations') === '1';
    } catch {
      userPaused = false;
    }

    if (reducedMotion || saveData || userPaused || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(target * eased));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayValue(target);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span
      ref={elRef}
      style={{ fontVariantNumeric: 'tabular-nums' }}
      aria-label={`${prefix}${target}${suffix}`}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
