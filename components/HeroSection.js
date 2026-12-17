'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { SITE_FACTS } from '../lib/siteFacts';
import { ButtonLink } from './Button';

const HERO_POSTER = {
  src: '/images/hero/hero1.webp',
  alt: 'Civil engineering and structural construction works by Maktub Engineering in Zambia'
};

const HERO_VIDEOS = [
  { src: '/resources/hero1.mp4', title: 'Civil Construction & Earthworks' },
  { src: '/resources/hero2.mp4', title: 'Heavy Plant Machinery & Supply Operations' },
  { src: '/resources/hero3.mp4', title: 'Precision Structural Building' }
];

const PAUSE_KEY = 'maktub_pause_animations';
const PAUSE_EVENT = 'maktub:pause-animations';

function subscribePause(callback) {
  if (typeof window === 'undefined') return () => { };
  window.addEventListener(PAUSE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(PAUSE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getPauseSnapshot() {
  try {
    return window.localStorage.getItem(PAUSE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function HeroSection() {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [videoIdx, setVideoIdx] = useState(0);
  const [canLoadVideo, setCanLoadVideo] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const userPaused = useSyncExternalStore(subscribePause, getPauseSnapshot, () => false);

  // Only enable video on desktop (>= 1024px) without reduced-motion or Save-Data
  useEffect(() => {
    const evaluateEligibility = () => {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saveData = Boolean(
        navigator.connection && navigator.connection.saveData === true
      );
      setCanLoadVideo(isDesktop && !reducedMotion && !saveData);
    };

    evaluateEligibility();
    const mqlDesktop = window.matchMedia('(min-width: 1024px)');
    const mqlMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    mqlDesktop.addEventListener('change', evaluateEligibility);
    mqlMotion.addEventListener('change', evaluateEligibility);

    return () => {
      mqlDesktop.removeEventListener('change', evaluateEligibility);
      mqlMotion.removeEventListener('change', evaluateEligibility);
    };
  }, []);

  // Pause when off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsInViewport(entry.isIntersecting));
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause when tab is hidden
  useEffect(() => {
    const onVis = () => setIsTabActive(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const shouldPlay = canLoadVideo && isInViewport && isTabActive && !userPaused;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (shouldPlay) {
      vid.playbackRate = 0.85;
      const p = vid.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => { });
      }
    } else if (!vid.paused) {
      vid.pause();
    }
  }, [shouldPlay, videoIdx]);

  // Rotate desktop video every 10s when actively playing
  useEffect(() => {
    if (!shouldPlay) return;
    const timer = setInterval(() => {
      setVideoReady(false);
      setVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [shouldPlay]);

  const togglePause = () => {
    try {
      const next = !userPaused;
      window.localStorage.setItem(PAUSE_KEY, next ? '1' : '0');
      window.dispatchEvent(new Event(PAUSE_EVENT));
    } catch {
      // localStorage unavailable
    }
  };

  return (
    <section
      ref={heroRef}
      className="hero-campaign"
      aria-label="Hero Introduction"
    >
      {/* Background media layer: mobile/Save-Data gets only the priority WebP poster */}
      <div className="hero-campaign-media" aria-hidden="true">
        <Image
          src={HERO_POSTER.src}
          alt={HERO_POSTER.alt}
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center"
        />

        {canLoadVideo && !userPaused ? (
          <video
            key={HERO_VIDEOS[videoIdx].src}
            ref={videoRef}
            src={HERO_VIDEOS[videoIdx].src}
            poster={HERO_POSTER.src}
            title={HERO_VIDEOS[videoIdx].title}
            className={`hero-campaign-video ${videoReady ? 'is-ready' : ''}`}
            muted
            playsInline
            loop
            preload="none"
            onCanPlay={() => setVideoReady(true)}
            controlsList="nodownload nofullscreen noremoteplayback"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
          />
        ) : null}

        <div className="hero-campaign-scrim" />
      </div>

      {/* Foreground campaign content */}
      <div className="hero-campaign-inner max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="hero-campaign-chips mb-6" aria-label="Core Accreditations">
              {SITE_FACTS.hero.trustChips.map((chip) => (
                <span key={chip} className="hero-campaign-chip">
                  {chip}
                </span>
              ))}
            </div>

            <h1 className="display-campaign text-white mb-5">
              {SITE_FACTS.hero.headline}
            </h1>

            <p className="hero-campaign-sub text-white/90 max-w-2xl mb-8">
              {SITE_FACTS.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <ButtonLink href="/contact" variant="primary" size="lg">
                <span>Get a Quote</span>
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="on-dark" size="lg">
                <span>Explore Services</span>
              </ButtonLink>
            </div>
          </div>

          {/* Balanced statutory & dispatch panel: full card on desktop, compact expandable row on mobile */}
          <div className="lg:col-span-4">
            <details className="lg:hidden rounded-md bg-[#0a0f0d]/75 backdrop-blur-md border border-white/15 px-4 py-3 text-white">
              <summary className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#fbbf24] cursor-pointer list-none">
                <span>Statutory Readiness &bull; PACRA {SITE_FACTS.registrations.pacra.code}</span>
                <i className="ti ti-chevron-down" aria-hidden="true" />
              </summary>
              <div className="pt-3 mt-3 border-t border-white/15 grid grid-cols-2 gap-3 text-xs font-mono uppercase tracking-[0.1em] text-white/90">
                <div>
                  <span className="text-white/65 block">Head Office</span>
                  <span>Lusaka HQ</span>
                </div>
                <div>
                  <span className="text-white/65 block">Regional</span>
                  <span>Muchinga</span>
                </div>
              </div>
            </details>

            <div className="hidden lg:block p-6 rounded-md bg-[#0a0f0d]/75 backdrop-blur-md border border-white/15 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#fbbf24]">
                <span>Statutory Readiness</span>
                <span>{SITE_FACTS.registrations.pacra.code}</span>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                100% Zambian-owned contractor cleared for public-sector tenders, Defence procurement, and nationwide industrial logistics.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15 text-xs font-mono uppercase tracking-[0.12em] text-white/90">
                <div>
                  <span className="text-white/65 block">Head Office</span>
                  <span>Lusaka HQ</span>
                </div>
                <div>
                  <span className="text-white/65 block">Regional</span>
                  <span>Muchinga</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
