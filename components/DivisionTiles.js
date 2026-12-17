import Link from 'next/link';
import Image from 'next/image';
import Section from './Section';

const DIVISIONS = [
  {
    id: 'civil',
    title: 'Civil Engineering & Roads',
    description: 'Commercial and institutional building works, feeder roads, earthworks, and structural refurbishments.',
    href: '/services#services-section-civil',
    image: '/images/placeholders/division-civil.svg',
    alt: 'Civil Engineering and Roads division placeholder graphic',
    tags: ['NCC Grade 5', 'Category R Roads', 'Structural Works']
  },
  {
    id: 'equipment',
    title: 'Heavy Equipment Supplies',
    description: 'Heavy machinery procurement, mobile site diagnostics, overhauls, and genuine OEM spare parts.',
    href: '/services#services-section-equipment',
    image: '/images/placeholders/division-equipment.svg',
    alt: 'Heavy Equipment Supplies division placeholder graphic',
    tags: ['CAT / Komatsu / Volvo', 'Mobile Servicing', 'OEM Spares']
  },
  {
    id: 'supplies',
    title: 'Corporate Supplies & PPE',
    description: 'Turnkey office and school furniture, IT hardware, certified safety wear, and bulk construction materials.',
    href: '/services#services-section-general',
    image: '/images/placeholders/division-supplies.svg',
    alt: 'Corporate Supplies and PPE division placeholder graphic',
    tags: ['Certified PPE', 'Office & School', 'Bulk Logistics']
  },
  {
    id: 'green-energy',
    title: 'Green Energy & Solar',
    description: 'Turnkey solar PV installations, BESS battery storage, industrial microgrids, and hybrid power EPC delivery.',
    href: '/green-energy',
    image: '/images/placeholders/division-green-energy.svg',
    alt: 'Green Energy and Solar division placeholder graphic',
    tags: ['20 Solutions', '8 EPC Stages', 'Grid Compliant'],
    wide: true
  }
];

export default function DivisionTiles() {
  return (
    <Section
      id="divisions-overview"
      surface="default"
    >
      <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16 space-y-4 reveal">
        <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading leading-[1.02]">
          Four Integrated Divisions
        </h2>
        <p className="text-sm sm:text-base text-[#141c18]/75 dark:text-white/75 leading-relaxed">
          Built for government ministries, NGOs, corporates, and institutions across all 10 provinces of Zambia.
        </p>
        <div className="pt-1">
          <Link
            href="/services"
            className="text-xs font-mono uppercase tracking-[0.2em] text-[#141c18] dark:text-white hover:text-[#d4891a] dark:hover:text-[#fbbf24] inline-flex items-center gap-2"
          >
            <span>Full Service Scope</span>
            <i className="ti ti-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="division-tiles-grid">
        {DIVISIONS.map((div, idx) => (
          <Link
            key={div.id}
            href={div.href}
            style={{ transitionDelay: `${idx * 70}ms` }}
            className={`division-tile group reveal ${div.wide ? 'division-tile-wide' : ''}`}
          >
            <div className="division-tile-media" aria-hidden="true">
              <Image
                src={div.image}
                alt={div.alt}
                fill
                sizes={div.wide ? '(max-width: 768px) 100vw, 1360px' : '(max-width: 768px) 100vw, 440px'}
                className="division-tile-img object-cover object-center"
              />
              <div className="division-tile-scrim" />
            </div>

            <div className="division-tile-content">
              <div className="division-tile-tags">
                {div.tags.map((tag) => (
                  <span key={tag} className="division-tile-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white font-heading">
                    {div.title}
                  </h3>
                  <span className="division-tile-arrow" aria-hidden="true">
                    <i className="ti ti-arrow-up-right" />
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
                  {div.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
