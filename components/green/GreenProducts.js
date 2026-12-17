'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import MediaFrame from '../MediaFrame';
import { GREEN_ENERGY_SOLUTIONS, getSolutionImage } from '../../lib/greenEnergyData';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'commercial-industrial', label: 'Commercial & Industrial' },
  { id: 'mining', label: 'Mining' },
  { id: 'agriculture', label: 'Agriculture' },
  { id: 'communities-offgrid', label: 'Off-Grid' },
  { id: 'epc-advisory', label: 'EPC & Advisory' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 },
  }),
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
};

export default function GreenProducts() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSolutions =
    activeCategory === 'all'
      ? GREEN_ENERGY_SOLUTIONS.slice(0, 9)
      : GREEN_ENERGY_SOLUTIONS.filter((s) => s.sector === activeCategory);

  return (
    <section
      id="green-solutions-catalog"
      className="py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto border-t border-[#141c18]/15 dark:border-white/10"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8"
      >
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading">
            Featured{' '}
            <span className="italic font-light font-editorial-heading text-[#d4891a] dark:text-[#fbbf24]">
              Solutions
            </span>
          </h2>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`min-h-[44px] px-4 py-2 text-xs uppercase font-mono tracking-[0.14em] transition-all duration-200 border rounded-sm ${activeCategory === cat.id
                ? 'bg-[#f5a623] text-[#0f172a] border-[#f5a623] font-bold shadow-sm'
                : 'bg-transparent text-[#141c18]/85 dark:text-white/85 border-[#141c18]/20 dark:border-white/20 hover:border-[#f5a623] font-medium'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Solutions grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredSolutions.map((item, i) => (
            <motion.article
              key={item.id}
              variants={cardVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              custom={i}
              layout
              className="group flex flex-col border border-[#141c18]/10 dark:border-white/10 bg-[#faf9f5] dark:bg-[#0d1410] hover:border-[#059669]/25 dark:hover:border-emerald-500/25 transition-all duration-400 hover:-translate-y-1"
            >
              {/* Image with unified bottom-aligned Inspect Specs bar */}
              <Link href={`/green-energy/${item.slug}`} className="block">
                <MediaFrame
                  src={getSolutionImage(item)}
                  alt={`${item.title} — Maktub Green Energy`}
                  ratio="4:3"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  badge={item.badge}
                  caption="Inspect Specs →"
                  captionSub={item.scale || 'Turnkey Solution'}
                  className="rounded-none border-0"
                />
              </Link>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em]">
                  <span className="text-[#141c18]/75 dark:text-white/75 truncate max-w-[65%] font-medium">{item.scale || '—'}</span>
                  <span className="text-[#d4891a] dark:text-[#fbbf24] font-bold">#{String(item.num).padStart(2, '0')}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white group-hover:text-[#d4891a] dark:group-hover:text-[#fbbf24] transition-colors duration-200 font-heading leading-tight">
                  {item.shortTitle || item.title}
                </h3>

                <p className="text-sm text-[#141c18]/80 dark:text-white/80 line-clamp-2 leading-relaxed">
                  {item.tagline}
                </p>

                <div className="pt-2 border-t border-[#141c18]/10 dark:border-white/10">
                  <Link
                    href={`/green-energy/${item.slug}`}
                    className="text-xs font-mono uppercase tracking-[0.16em] text-[#d4891a] dark:text-[#fbbf24] inline-flex items-center gap-1.5 hover:gap-3 transition-all duration-200"
                  >
                    <span>Detailed Overview</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* CTA footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-14 text-center"
      >
        <a
          href="#green-energy-quote"
          className="inline-flex items-center gap-4 px-8 py-4 border border-[#141c18]/20 dark:border-white/20 hover:border-[#059669] dark:hover:border-emerald-500 text-xs font-mono uppercase tracking-[0.25em] text-[#141c18] dark:text-white transition-all hover:bg-emerald-500/8 group"
        >
          <span>Request a Multi-Megawatt Technical Proposal</span>
          <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
        </a>
      </motion.div>
    </section>
  );
}
