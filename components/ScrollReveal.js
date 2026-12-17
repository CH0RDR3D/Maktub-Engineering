'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

function animateCounter(el) {
  if (el.dataset.animated === 'true') return;
  el.dataset.animated = 'true';
  
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 1400;
  let start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const currentVal = Math.round(eased * target);
    el.textContent = `${prefix}${currentVal.toLocaleString()}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Re-run observer whenever route changes
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, [data-target]');
    if (!elements.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let userPaused = false;
    try {
      userPaused = window.localStorage.getItem('maktub_pause_animations') === '1';
    } catch {
      userPaused = false;
    }

    const revealElement = (el) => {
      el.classList.add('visible');
      if (el.hasAttribute('data-target')) {
        animateCounter(el);
      }
      el.querySelectorAll('[data-target]').forEach((counter) => {
        animateCounter(counter);
      });
    };

    if (reducedMotion || userPaused || typeof IntersectionObserver === 'undefined') {
      elements.forEach(revealElement);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        revealElement(el);
      } else {
        observer.observe(el);
      }
    });

    // Failsafe: ensure no content ever remains faded if observer does not fire
    const failsafeTimer = setTimeout(() => {
      elements.forEach((el) => {
        if (!el.classList.contains('visible')) {
          revealElement(el);
        }
      });
    }, 1500);

    return () => {
      clearTimeout(failsafeTimer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
