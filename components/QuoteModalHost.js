'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const QuoteBuilder = dynamic(() => import('./QuoteBuilder'), {
  ssr: false,
  loading: () => (
    <div className="p-8 text-center text-sm font-mono uppercase tracking-[0.18em]">
      Loading quote builder...
    </div>
  )
});

export const OPEN_QUOTE_EVENT = 'maktub:open-quote';

/**
 * Helper to open the global QuoteBuilder dialog from any client component.
 * @param {{ serviceId?: string, province?: string }} [detail]
 */
export function openQuoteModal(detail = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_QUOTE_EVENT, { detail }));
}

export default function QuoteModalHost() {
  const [open, setOpen] = useState(false);
  const [initialServiceId, setInitialServiceId] = useState('');
  const [initialProvince, setInitialProvince] = useState('');
  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const onOpen = (e) => {
      lastTriggerRef.current = document.activeElement;
      const detail = e?.detail || {};
      setInitialServiceId(detail.serviceId || '');
      setInitialProvince(detail.province || '');
      setOpen(true);
    };

    window.addEventListener(OPEN_QUOTE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
      requestAnimationFrame(() => lastTriggerRef.current?.focus());
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="quote-dialog"
      aria-label="Request a Quote"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      {open ? (
        <div className="quote-dialog-panel">
          <QuoteBuilder
            key={`${initialServiceId}-${initialProvince}`}
            initialServiceId={initialServiceId}
            initialProvince={initialProvince}
            onClose={handleClose}
          />
        </div>
      ) : null}
    </dialog>
  );
}
