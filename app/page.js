import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import StatsBar from '../components/StatsBar';
import DivisionTiles from '../components/DivisionTiles';
import ServiceCategoryGrid from '../components/ServiceCategoryGrid';
import MediaFrame from '../components/MediaFrame';
import CoverageMap from '../components/CoverageMap';
import DownloadsStrip from '../components/DownloadsStrip';
import SelectedProjects from '../components/SelectedProjects';
import { getSiteStats, SITE_FACTS } from '../lib/siteFacts';
import SunriseBackdrop from '../components/SunriseBackdrop';
import Image from 'next/image';
import backdrop from '../resources/construction2.webp';

export const metadata = {
  title: 'Engineering, Construction & General Supply in Zambia',
  description: 'Maktub Engineering & General Supply Limited delivers civil construction, heavy equipment, green energy, and general supply solutions across Zambia.',
  alternates: { canonical: '/' }
};

export default function HomePage() {
  return (
    <div className="home-page-container w-full bg-[#faf9f5] dark:bg-[#0a0f0d] text-[#141c18] dark:text-[#f8fafc] overflow-x-hidden font-sans">
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. STATS BAR */}
      <StatsBar items={getSiteStats()} />

      {/* 2b. FOUR CORE DIVISION TILES */}
      <DivisionTiles />

      {/* 3. FEATURED SERVICES GRID */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-[#141c18]/15 dark:border-white/15">
        <SunriseBackdrop variant="skyline" />
        <div className="relative z-10 section-inner">
          <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12 space-y-4 reveal">
            {/* <div className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.25em] font-mono text-[#141c18]/60 dark:text-white/60">
              <span>CORE ENGINEERING &amp; SUPPLIES</span>
            </div> */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight text-[#141c18] dark:text-white font-editorial-display leading-tight">
              Featured <span className="italic font-editorial-heading text-[#d4891a] dark:text-[#fbbf24]">Services &amp; Supplies</span>
            </h2>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#141c18]/70 dark:text-white/70 leading-relaxed font-light">
              From full-scale commercial civil construction and machinery procurement to corporate supplies and certified safety wear.
            </p>
          </div>

          <div className="reveal">
            <ServiceCategoryGrid limit={6} showFilters={false} showGreenTile={false} />
          </div>

          <div className="mt-12 text-center reveal">
            <Link href="/services" className="btn-secondary-modern inline-flex">
              <span>View All Services &amp; Specifications</span>
              <i className="ti ti-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHO WE ARE */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-[#141c18]/15 dark:border-white/15 bg-[#f3f1ea]/50 dark:bg-[#0f1613]/50">
        <SunriseBackdrop variant="embers" fade="left" />
        <div className="relative z-10 section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-8 reveal-left">
              {/* <div className="flex items-center space-x-3 text-xs uppercase tracking-[0.25em] font-mono text-[#141c18]/60 dark:text-white/60">
                <span>[ 03 / HERITAGE ]</span>
                <span>&bull;</span>
                <span>CITIZEN-OWNED INFRASTRUCTURE</span>
              </div> */}

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight text-[#141c18] dark:text-white font-editorial-display leading-[1.02]">
                A <span className="italic font-editorial-heading text-[#d4891a] dark:text-[#fbbf24]">Zambian-Owned</span> Partner You Can Trust
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#141c18]/80 dark:text-white/80 font-light">
                Maktub Engineering &amp; General Supply Limited is a fully registered, citizen-owned enterprise delivering integrated engineering solutions and dependable supply services to both public and private sector clients across Zambia.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#141c18]/80 dark:text-white/80 font-light">
                Since our incorporation in January 2020, we have grown to handle multi-disciplinary infrastructure works, government contracts, defense procurement clearances, and high-volume corporate logistics with unwavering commitment to quality and safety.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-3 p-3 border border-[#141c18]/15 dark:border-white/15 text-xs font-mono uppercase tracking-[0.18em]">
                  <i className="ti ti-check text-[#059669] dark:text-[#34d399]" aria-hidden="true" />
                  <span>Grade 5 NCC Certified Contractor</span>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-[#141c18]/15 dark:border-white/15 text-xs font-mono uppercase tracking-[0.18em]">
                  <i className="ti ti-check text-[#059669] dark:text-[#34d399]" aria-hidden="true" />
                  <span>Licensed by EIZ Registered Org</span>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-[#141c18]/15 dark:border-white/15 text-xs font-mono uppercase tracking-[0.18em]">
                  <i className="ti ti-check text-[#059669] dark:text-[#34d399]" aria-hidden="true" />
                  <span>Cleared Ministry of Defence Vendor</span>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-[#141c18]/15 dark:border-white/15 text-xs font-mono uppercase tracking-[0.18em]">
                  <i className="ti ti-check text-[#059669] dark:text-[#34d399]" aria-hidden="true" />
                  <span>ZPPA Registered &bull; CEEC Citizen Owned</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link href="/about" className="btn-primary-modern">
                  <span>Learn More About Us</span>
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </Link>
                <Link href="/credentials" className="btn-secondary-modern">
                  <i className="ti ti-file-certificate" aria-hidden="true" />
                  <span>View Certifications</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative reveal-right">
              <MediaFrame
                src="/resources/equipment.webp"
                alt="Maktub engineers and heavy equipment on site"
                ratio="3:4"
                sizes="(max-width: 768px) 100vw, 540px"
                captionSub="100% ZAMBIAN OWNED"
                caption={`INCORPORATED ${SITE_FACTS.incorporationShort.toUpperCase()} · ${SITE_FACTS.registrations.pacra.label.toUpperCase()}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEYOND CONSTRUCTION / GENERAL SUPPLIES */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-[#141c18]/15 dark:border-white/15">
        <SunriseBackdrop variant="embers" fade="right" flip />
        <div className="relative z-10 section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 relative reveal-left">
              <MediaFrame
                src="/resources/warehouse.webp"
                alt="Maktub supply chain, civil works and logistics"
                ratio="3:4"
                sizes="(max-width: 768px) 100vw, 540px"
                captionSub="SUPPLY CHAIN INTEGRITY"
                caption="PROMPT DELIVERY ACROSS ALL 10 PROVINCES"
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-8 reveal-right">
              {/* <div className="flex items-center space-x-3 text-xs uppercase tracking-[0.25em] font-mono text-[#141c18]/60 dark:text-white/60">
                <span>[ LOGISTICS ]</span>
                <span>&bull;</span>
                <span>DEPENDABLE PROCUREMENT</span>
              </div> */}

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight text-[#141c18] dark:text-white font-editorial-display leading-[1.02]">
                Beyond <span className="italic font-editorial-heading text-[#d4891a] dark:text-[#fbbf24]">Construction</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#141c18]/80 dark:text-white/80 font-light">
                Our general supply division ensures your operations never skip a beat. We supply everything from high-grade structural building materials to turnkey office ergonomics, school desks, and laboratory fittings.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#141c18]/80 dark:text-white/80 font-light">
                With warehouses and supply networks spanning Lusaka, the Copperbelt, and Muchinga Province, we provide dependable procurement for government ministries, NGOs, private corporations, and educational institutions.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-[0.2em] border border-[#141c18]/15 dark:border-white/15">Office Furniture</span>
                <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-[0.2em] border border-[#141c18]/15 dark:border-white/15">IT Hardware</span>
                <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-[0.2em] border border-[#141c18]/15 dark:border-white/15">Certified PPE</span>
                <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-[0.2em] border border-[#141c18]/15 dark:border-white/15">Cement &amp; Steel</span>
                <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-[0.2em] border border-[#141c18]/15 dark:border-white/15">Machinery Tools</span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary-modern">
                  <i className="ti ti-message-dots" aria-hidden="true" />
                  <span>Discuss Your Supply Needs</span>
                </Link>
                <Link href="/services#services-section-general" className="btn-secondary-modern">
                  <span>Explore Supply Catalog</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GREEN ENERGY BANNER TEASER (Dark Amber & Charcoal) */}
      <section className="relative border-b border-white/15 overflow-hidden bg-[#141c18] text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/resources/green-energy/top-view-paper-with-green-energy-message.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f0d]/95 via-[#0a0f0d]/85 to-[#0a0f0d]/75" />
        </div>
        <SunriseBackdrop variant="sunrise" tone="dark" fade="left" />

        {/* Content */}
        <div className="relative z-10 section-inner py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              {/* <div className="inline-flex items-center space-x-2.5 text-xs uppercase tracking-[0.18em] font-mono text-[#fbbf24]">
                <i className="ti ti-leaf text-[#34d399]" aria-hidden="true" />
                <span>[ SUSTAINABILITY &bull; RENEWABLE DIVISION ]</span>
              </div> */}

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white font-heading leading-[1.02]">
                Powering A <span className="italic font-editorial-heading text-[#fbbf24]">Resilient</span> Zambia
              </h2>

              <p className="text-base text-white/85 font-normal leading-relaxed max-w-2xl">
                Discover our turnkey solar installations, BESS energy storage, industrial microgrids, and eco-conscious construction practices engineered to eliminate downtime and reduce electricity overheads.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-5 border-t border-white/15 max-w-xl">
                <div>
                  <span className="text-3xl sm:text-4xl font-bold text-[#fbbf24] block font-heading">20</span>
                  <span className="text-sm text-white/85">Solutions</span>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-bold text-[#fbbf24] block font-heading">8</span>
                  <span className="text-sm text-white/85">EPC Stages</span>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-bold text-[#fbbf24] block font-heading">100%</span>
                  <span className="text-sm text-white/85">Grid Compliant</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end">
              <Link href="/green-energy" className="maktub-btn maktub-btn-primary maktub-btn-lg w-full sm:w-auto">
                <i className="ti ti-solar-panel text-[#0f172a]" aria-hidden="true" />
                <span>Explore Green Energy</span>
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6b. SELECTED PROJECTS & NATIONAL COVERAGE & TENDER DOWNLOADS */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#141c18]/15 dark:border-white/15 bg-[#f3f1ea]/50 dark:bg-[#0f1613]/50">
        <div className="section-inner space-y-14 lg:space-y-16">
          {/* <div>
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3 reveal">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#059669] dark:text-[#34d399]">
                [ SELECTED PROJECTS (PLACEHOLDERS) ]
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading leading-tight">
                Project Scope Examples
              </h2>
              <p className="text-sm sm:text-base text-[#141c18]/75 dark:text-white/75">
                Structured project slots ready for verified photography and client outcomes.
              </p>
            </div>
            <SelectedProjects compact />
          </div> */}

          <div className="pt-12 border-t border-[#141c18]/15 dark:border-white/15">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3 reveal">
              {/* <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#059669] dark:text-[#34d399]">
                [ 07 / NATIONAL FOOTPRINT ]
              </div> */}
              <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading leading-tight">
                All 10 Provinces Covered
              </h2>
              <p className="text-sm sm:text-base text-[#141c18]/75 dark:text-white/75">
                Select any province to inspect branch offices, supply hubs, and direct dispatch services.
              </p>
            </div>
            <CoverageMap compact />
          </div>

          <div className="pt-12 border-t border-[#141c18]/15 dark:border-white/15">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading">
                  Procurement &amp; Compliance Downloads
                </h2>
              </div>
              <Link
                href="/credentials"
                className="text-xs font-mono uppercase tracking-[0.2em] text-[#141c18] dark:text-white hover:text-[#d4891a] dark:hover:text-[#fbbf24] inline-flex items-center gap-2"
              >
                <span>All 8 Accreditations</span>
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <DownloadsStrip compact />
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA SECTION (Solid Dark Panel) */}
      <section data-sticky-hide="true" className="relative overflow-hidden py-14 sm:py-20">
        <SunriseBackdrop variant="embers" />
        <div className="relative z-10 section-inner">
          <div className="rounded-xl bg-[#141c18] text-white border border-white/12 shadow-xl p-8 sm:p-12 lg:p-16 text-center space-y-6 reveal">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white font-heading leading-tight max-w-4xl mx-auto">
              Let&apos;s Build Something <span className="italic font-editorial-heading text-[#fbbf24]">Exceptional</span> Together
            </h2>

            <p className="text-base text-white/85 max-w-xl mx-auto leading-relaxed">
              Contact our engineering and procurement specialists today for quotations, tender submissions, or project feasibility consultations.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact" className="maktub-btn maktub-btn-primary maktub-btn-lg w-full sm:w-auto">
                <i className="ti ti-mail" aria-hidden="true" />
                <span>Get a Free Quote</span>
              </Link>
              <a
                href={SITE_FACTS.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="maktub-btn maktub-btn-on-dark maktub-btn-lg w-full sm:w-auto"
              >
                <i className="ti ti-brand-whatsapp text-[#34d399]" aria-hidden="true" />
                <span>WhatsApp Us Directly</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

