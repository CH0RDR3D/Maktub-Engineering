'use client';

import { useEffect } from 'react';

const TABLER_CSS_URL =
  'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css';

/**
 * Loads the Tabler icon webfont stylesheet asynchronously after initial paint
 * so it never blocks FCP/LCP on throttled mobile connections.
 */
export default function NonBlockingIcons() {
  useEffect(() => {
    if (document.querySelector(`link[href="${TABLER_CSS_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = TABLER_CSS_URL;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }, []);

  return null;
}
