'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import MediaFrame from './MediaFrame';
import {
  SERVICE_CATEGORIES,
  SERVICE_DIVISIONS,
  GREEN_ENERGY_LINK_TILE
} from '../lib/serviceCategories';
import { Button, ButtonLink } from './Button';
import { openQuoteModal } from './QuoteModalHost';

const VALID_DIVISIONS = new Set(SERVICE_DIVISIONS.map((d) => d.id));

export default function ServiceCategoryGrid({
  limit,
  showFilters = true,
  showGreenTile = true
}) {
  const [activeDivision, setActiveDivision] = useState('all');
  const [activeService, setActiveService] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  // Hydrate initial ?division= and #service-<id> from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const divParam = params.get('division');
    if (divParam && VALID_DIVISIONS.has(divParam)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveDivision(divParam);
    }

    const hash = window.location.hash;
    if (hash && hash.startsWith('#service-')) {
      const targetId = hash.replace('#service-', '');
      const matched = SERVICE_CATEGORIES.find((s) => s.id === targetId);
      if (matched) {
        setActiveService(matched);
      }
    }
  }, []);

  // Sync native <dialog> open/close, body scroll lock, and focus return
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeService) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeService]);

  const handleDivisionChange = (divId) => {
    setActiveDivision(divId);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (divId === 'all') {
        url.searchParams.delete('division');
      } else {
        url.searchParams.set('division', divId);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const openServiceDialog = (service, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setActiveService(service);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.hash = `service-${service.id}`;
      window.history.replaceState({}, '', url.toString());
    }
  };

  const closeServiceDialog = () => {
    setActiveService(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.hash.startsWith('#service-')) {
        url.hash = '';
        window.history.replaceState({}, '', url.toString());
      }
    }
    if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeServiceDialog();
    }
  };

  const filtered =
    activeDivision === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((s) => s.division === activeDivision);

  const displayed = typeof limit === 'number' ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters ? (
        <div
          className="service-filter-strip mb-8"
          role="group"
          aria-label="Filter services by division"
        >
          {SERVICE_DIVISIONS.map((div) => {
            const pressed = activeDivision === div.id;
            return (
              <button
                key={div.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => handleDivisionChange(div.id)}
                className={`service-filter-chip ${pressed ? 'is-active' : ''}`}
              >
                {div.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="service-cards-grid">
        {displayed.map((service, idx) => (
          <button
            key={service.id}
            type="button"
            onClick={(e) => openServiceDialog(service, e.currentTarget)}
            style={{ transitionDelay: `${(idx % 3) * 65}ms` }}
            className="service-grid-card group text-left reveal"
            aria-haspopup="dialog"
          >
            <MediaFrame
              src={service.image}
              alt={service.alt}
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
              badge={service.tag}
              className="rounded-none border-0"
            />

            <div className="service-grid-card-body">
              <span className="service-grid-card-div">{service.divisionLabel}</span>
              <h3 className="service-grid-card-title">{service.title}</h3>
              <p className="service-grid-card-desc">{service.shortDescription}</p>
              <div className="service-grid-card-action">
                <span>View Specifications</span>
                <i className="ti ti-arrow-up-right" aria-hidden="true" />
              </div>
            </div>
          </button>
        ))}

        {showGreenTile && (activeDivision === 'all' || activeDivision === 'civil') ? (
          <Link
            href={GREEN_ENERGY_LINK_TILE.href}
            className={`service-grid-card service-grid-card-green group text-left ${
              activeDivision === 'all' && !limit ? 'service-grid-card-green-wide' : ''
            }`.trim()}
          >
            <div className="service-grid-card-body flex flex-col justify-between h-full">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 text-xs font-mono uppercase tracking-[0.14em] rounded bg-[#f5a623]/20 text-[#fbbf24] border border-[#f5a623]/30">
                  {GREEN_ENERGY_LINK_TILE.tag}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-white font-heading">
                  {GREEN_ENERGY_LINK_TILE.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  {GREEN_ENERGY_LINK_TILE.description}
                </p>
              </div>
              <div className="service-grid-card-action text-[#fbbf24] pt-4">
                <span>Explore Green Energy Division</span>
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </div>
            </div>
          </Link>
        ) : null}
      </div>

      {/* Native <dialog> popup for service specifications */}
      <dialog
        ref={dialogRef}
        className="service-dialog"
        aria-labelledby={activeService ? 'service-dialog-title' : undefined}
        onCancel={(e) => {
          e.preventDefault();
          closeServiceDialog();
        }}
        onClick={handleBackdropClick}
      >
        {activeService ? (
          <div className="service-dialog-panel">
            <div className="relative">
              <MediaFrame
                src={activeService.image}
                alt={activeService.alt}
                ratio="16:9"
                sizes="(max-width: 768px) 100vw, 680px"
                badge={activeService.tag}
                className="rounded-none border-0 max-h-[250px]"
              />
              <button
                type="button"
                onClick={closeServiceDialog}
                className="service-dialog-close"
                aria-label="Close service specifications"
              >
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>

            <div className="service-dialog-content">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] mb-1">
                {activeService.divisionLabel}
              </div>
              <h3
                id="service-dialog-title"
                className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading mb-3"
              >
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base text-[#141c18]/80 dark:text-white/80 leading-relaxed mb-5">
                {activeService.description}
              </p>

              <div className="mb-5">
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#141c18]/60 dark:text-white/60 mb-2">
                  Key Capabilities
                </div>
                <ul className="space-y-2 text-sm text-[#141c18]/85 dark:text-white/85">
                  {activeService.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <i className="ti ti-check text-[#059669] dark:text-[#34d399] mt-1 shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {activeService.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] border border-[#141c18]/20 dark:border-white/20 rounded"
                  >
                    {cred}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#141c18]/15 dark:border-white/15">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="flex-1"
                  onClick={() => {
                    const id = activeService.id;
                    closeServiceDialog();
                    openQuoteModal({ serviceId: id });
                  }}
                >
                  <span>Request a quote for this</span>
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </Button>
                <ButtonLink
                  href="/resources/pdf/MAKTUBPROFILE.pdf"
                  variant="secondary"
                  size="md"
                  external
                >
                  <i className="ti ti-file-type-pdf" aria-hidden="true" />
                  <span>Download profile</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
