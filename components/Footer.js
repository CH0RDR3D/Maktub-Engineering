'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { navItems } from '../lib/navigation';
import { SITE_FACTS } from '../lib/siteFacts';

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer border-t border-[#141c18]/15 dark:border-white/15 bg-[#faf9f5] dark:bg-[#0a0f0d] text-[#141c18] dark:text-white pt-20 pb-12">
      <div className="section-inner footer-inner max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#141c18]/15 dark:border-white/15">
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/maktub-logo.png"
                alt="Maktub Engineering Logo"
                width={42}
                height={42}
                className="shrink-0"
              />
              <div>
                <div className="text-lg font-bold uppercase tracking-tight font-editorial-display leading-tight">
                  Maktub Engineering
                </div>
                <div className="text-xs uppercase font-mono tracking-[0.14em] text-[#141c18]/70 dark:text-white/70">
                  &amp; General Supply Limited
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#141c18]/70 dark:text-white/70 font-light leading-relaxed max-w-sm">
              Empowering your vision by helping you to build stronger structures. Proudly Zambian-owned, delivering civil engineering excellence, heavy equipment, and dependable general supplies nationwide since January 2020.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-2.5 py-1 text-xs font-mono uppercase tracking-[0.12em] border border-[#141c18]/20 dark:border-white/20">
                PACRA {SITE_FACTS.registrations.pacra.code}
              </span>
              <span className="px-2.5 py-1 text-xs font-mono uppercase tracking-[0.12em] border border-[#141c18]/20 dark:border-white/20">
                {SITE_FACTS.registrations.eiz.label}
              </span>
              <span className="px-2.5 py-1 text-xs font-mono uppercase tracking-[0.12em] border border-[#141c18]/20 dark:border-white/20">
                {SITE_FACTS.registrations.ncc.label}
              </span>
              <span className="px-2.5 py-1 text-xs font-mono uppercase tracking-[0.12em] border border-[#141c18]/20 dark:border-white/20">
                {SITE_FACTS.registrations.zppa.label}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <ul className="space-y-2.5 text-sm text-[#141c18]/80 dark:text-white/80">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Solutions */}
          <div className="lg:col-span-3 space-y-4">
            <ul className="space-y-2.5 text-sm text-[#141c18]/80 dark:text-white/80">
              <li>
                <Link
                  href="/services#services-section-civil"
                  className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-block"
                >
                  Civil Engineering &amp; Roads
                </Link>
              </li>
              <li>
                <Link
                  href="/services#services-section-equipment"
                  className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-block"
                >
                  Heavy Equipment Supplies
                </Link>
              </li>
              <li>
                <Link
                  href="/services#services-section-general"
                  className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-block"
                >
                  Corporate Supplies &amp; PPE
                </Link>
              </li>
              <li>
                <Link
                  href="/green-energy"
                  className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-block text-[#059669] dark:text-[#34d399] font-medium"
                >
                  Green Energy &amp; Solar &rarr;
                </Link>
              </li>
              <li>
                <Link
                  href="/credentials"
                  className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-block"
                >
                  Certifications &amp; Licenses
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Locations */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-3 text-sm text-[#141c18]/85 dark:text-white/85">
              <div>
                <span className="font-mono uppercase tracking-wider block text-xs text-[#d4891a] dark:text-[#fbbf24]">
                  {SITE_FACTS.branches[0].shortTitle}
                </span>
                <p>{SITE_FACTS.branches[0].shortAddress}</p>
              </div>

              <div>
                <span className="font-mono uppercase tracking-wider block text-xs text-[#d4891a] dark:text-[#fbbf24]">
                  {SITE_FACTS.branches[1].shortTitle}
                </span>
                <p>{SITE_FACTS.branches[1].shortAddress}</p>
              </div>

              <div className="pt-2 font-mono uppercase text-xs space-y-1">
                <div>
                  <a href={`tel:${SITE_FACTS.contact.primaryPhone}`} className="hover:underline">
                    {SITE_FACTS.contact.primaryPhoneFormatted}
                  </a>
                </div>
                <div>
                  <a href={`mailto:${SITE_FACTS.contact.email}`} className="hover:underline">
                    {SITE_FACTS.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#141c18]/70 dark:text-white/70 gap-4">
          <div className="flex items-center space-x-4">
            <span>&copy; {currentYear} Maktub Engineering. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-6">
            <span>{SITE_FACTS.registrations.zra.label}</span>
            <span>Lusaka, Zambia</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-[#059669] dark:hover:text-[#34d399] transition-colors inline-flex items-center space-x-1 focus:outline-none"
              aria-label="Back to top of page"
            >
              <span>Top</span>
              <span>&uarr;</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
