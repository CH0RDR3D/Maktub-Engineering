'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { SITE_FACTS } from '../lib/siteFacts';
import { openQuoteModal } from './QuoteModalHost';

const DISMISS_STORAGE_KEY = 'maktub_sticky_bar_dismissed';
const DISMISS_EVENT = 'maktub:sticky-bar-dismissed';

function subscribeDismissed(callback) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(DISMISS_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(DISMISS_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getDismissedSnapshot() {
  try {
    return window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function StickyQuoteBar() {
  const [pastHero, setPastHero] = useState(false);
  const [hiddenByOverlap, setHiddenByOverlap] = useState(false);
  const dismissed = useSyncExternalStore(
    subscribeDismissed,
    getDismissedSnapshot,
    () => false
  );

  useEffect(() => {
    const heroEl = document.querySelector('.hero-campaign, .page-hero-header, .ge-hero-section');
    const handleScroll = () => {
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom < 80);
      } else {
        setPastHero(window.scrollY > 420);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const hideTargets = document.querySelectorAll('[data-sticky-hide="true"], footer.site-footer');
    const visibleSet = new Set();
    let io;
    if (typeof IntersectionObserver !== 'undefined' && hideTargets.length) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleSet.add(entry.target);
            } else {
              visibleSet.delete(entry.target);
            }
          });
          const anyDialogOpen = Boolean(document.querySelector('dialog[open]'));
          setHiddenByOverlap(visibleSet.size > 0 || anyDialogOpen);
        },
        { threshold: 0.05 }
      );
      hideTargets.forEach((el) => io.observe(el));
    }

    const mutObs = new MutationObserver(() => {
      const anyDialogOpen = Boolean(document.querySelector('dialog[open]'));
      setHiddenByOverlap(visibleSet.size > 0 || anyDialogOpen);
    });
    mutObs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (io) io.disconnect();
      mutObs.disconnect();
    };
  }, []);

  const isVisible = pastHero && !hiddenByOverlap;

  const handleDismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, '1');
      window.dispatchEvent(new Event(DISMISS_EVENT));
    } catch {
      // sessionStorage unavailable
    }
  };

  if (dismissed) return null;

  return (
    <>
      {/* Mobile sticky action bar (< 768px): visible only after hero, hides near CTA/footer */}
      <nav
        className={`sticky-quote-bar-mobile md:hidden ${isVisible ? 'is-visible' : ''}`}
        aria-label="Quick Quote & Contact Actions"
        aria-hidden={!isVisible}
      >
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="sqb-mobile-primary border-0 cursor-pointer"
          tabIndex={isVisible ? 0 : -1}
        >
          <span>Get a Quote</span>
        </button>
        <a
          href={SITE_FACTS.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sqb-mobile-action"
          aria-label="Chat on WhatsApp"
          tabIndex={isVisible ? 0 : -1}
        >
          <i className="ti ti-brand-whatsapp" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${SITE_FACTS.contact.primaryPhone}`}
          className="sqb-mobile-action"
          aria-label={`Call ${SITE_FACTS.contact.primaryPhoneDisplay}`}
          tabIndex={isVisible ? 0 : -1}
        >
          <i className="ti ti-phone" aria-hidden="true" />
          <span>Call</span>
        </a>
      </nav>

      {/* Desktop slim bottom-docked bar (>= 768px): visible after scrolling past hero */}
      <aside
        className={`sticky-quote-bar-desktop hidden md:flex ${isVisible ? 'is-visible' : ''}`}
        aria-label="Quick Quote Bar"
        aria-hidden={!isVisible}
      >
        <div className="sqb-desktop-inner">
          <div className="sqb-desktop-copy">
            <span className="sqb-desktop-badge">{SITE_FACTS.registrations.ncc.label}</span>
            <span className="sqb-desktop-text">
              Need a tender quotation or engineering scope?
            </span>
          </div>

          <div className="sqb-desktop-actions">
            <a
              href={`tel:${SITE_FACTS.contact.primaryPhone}`}
              className="sqb-desktop-link"
              tabIndex={isVisible ? 0 : -1}
            >
              <i className="ti ti-phone" aria-hidden="true" />
              <span>{SITE_FACTS.contact.primaryPhoneDisplay}</span>
            </a>
            <a
              href={SITE_FACTS.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sqb-desktop-link"
              tabIndex={isVisible ? 0 : -1}
            >
              <i className="ti ti-brand-whatsapp" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="sqb-desktop-cta border-0 cursor-pointer"
              tabIndex={isVisible ? 0 : -1}
            >
              <span>Get a Quote</span>
              <i className="ti ti-arrow-right" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="sqb-desktop-dismiss"
              aria-label="Dismiss quick quote bar for this session"
              tabIndex={isVisible ? 0 : -1}
            >
              <i className="ti ti-x" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
