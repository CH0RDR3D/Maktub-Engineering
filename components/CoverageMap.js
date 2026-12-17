'use client';

import { useRef, useState } from 'react';
import { SITE_FACTS } from '../lib/siteFacts';
import { Button } from './Button';
import { openQuoteModal } from './QuoteModalHost';

/**
 * 4x4 schematic tile-grid ordered to roughly reflect Zambia's geography:
 * Row 1:  (empty)       Luapula      Northern     (empty)
 * Row 2:  North-Western Copperbelt   Muchinga     (empty)
 * Row 3:  Western       Central      (empty)      Eastern
 * Row 4:  (empty)       Southern     Lusaka       (empty)
 */
const PROVINCE_TILES = [
  {
    id: 'Luapula',
    code: 'LUA',
    row: 0,
    col: 1,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Serviced via Copperbelt & Muchinga supply network',
    services: 'Civil engineering, PPE, construction materials, solar PV'
  },
  {
    id: 'Northern',
    code: 'NOR',
    row: 0,
    col: 2,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Serviced via Muchinga & Lusaka logistics',
    services: 'Civil works, school & institutional supplies, solar installations'
  },
  {
    id: 'North-Western',
    code: 'NWE',
    row: 1,
    col: 0,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Serviced via Copperbelt & Lusaka logistics',
    services: 'Heavy machinery servicing, OEM spares, mining-spec PPE'
  },
  {
    id: 'Copperbelt',
    code: 'COP',
    row: 1,
    col: 1,
    type: 'hub',
    status: 'Supply Network Hub',
    address: 'Active warehouse & supply network coverage',
    services: 'Heavy equipment, OEM spare parts, industrial PPE, civil engineering'
  },
  {
    id: 'Muchinga',
    code: 'MUC',
    row: 1,
    col: 2,
    type: 'branch',
    status: 'Provincial Branch',
    address: SITE_FACTS.branches[1].street,
    services: 'Regional coordination, civil construction, general & institutional supplies'
  },
  {
    id: 'Western',
    code: 'WES',
    row: 2,
    col: 0,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Nationwide fleet dispatch from Lusaka HQ',
    services: 'Borehole & solar power, institutional furniture, civil works'
  },
  {
    id: 'Central',
    code: 'CEN',
    row: 2,
    col: 1,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Direct corridor dispatch from Lusaka HQ',
    services: 'Road & bridge works, construction materials, solar microgrids'
  },
  {
    id: 'Eastern',
    code: 'EAS',
    row: 2,
    col: 3,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Direct dispatch from Lusaka HQ',
    services: 'Institutional building works, school furniture, agro-solar'
  },
  {
    id: 'Southern',
    code: 'SOU',
    row: 3,
    col: 1,
    type: 'coverage',
    status: 'Delivery Coverage',
    address: 'Direct corridor dispatch from Lusaka HQ',
    services: 'Commercial building, roadworks, commercial solar PV'
  },
  {
    id: 'Lusaka',
    code: 'LSK',
    row: 3,
    col: 2,
    type: 'branch',
    status: 'Head Office',
    address: SITE_FACTS.branches[0].street,
    services: 'Full engineering, tender desk, corporate supplies, solar EPC'
  }
];

export default function CoverageMap({ compact = false }) {
  const [selectedId, setSelectedId] = useState('Lusaka');
  const tileRefs = useRef([]);

  const selected =
    PROVINCE_TILES.find((p) => p.id === selectedId) || PROVINCE_TILES[9];

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % PROVINCE_TILES.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + PROVINCE_TILES.length) % PROVINCE_TILES.length;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = PROVINCE_TILES[nextIdx];
      setSelectedId(target.id);
      tileRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="coverage-map-wrap">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Stylized 10-Province Schematic Tile Grid */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-[0.1em] mb-4">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#f5a623] inline-block" aria-hidden="true" />
              <span>Branch Office ({SITE_FACTS.branchCount}: Lusaka &amp; Muchinga)</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#2563eb] inline-block" aria-hidden="true" />
              <span>Supply Network Hub (Copperbelt)</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#059669] inline-block" aria-hidden="true" />
              <span>Delivery Coverage (All {SITE_FACTS.coverageProvincesCount} Provinces)</span>
            </span>
          </div>

          <div
            className="coverage-tile-grid"
            role="group"
            aria-label="Zambia 10-province service coverage schematic"
          >
            {PROVINCE_TILES.map((prov, idx) => {
              const isSelected = prov.id === selected.id;
              const typeClass =
                prov.type === 'branch'
                  ? 'is-branch'
                  : prov.type === 'hub'
                  ? 'is-hub'
                  : 'is-coverage';

              return (
                <button
                  key={prov.id}
                  ref={(el) => {
                    tileRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setSelectedId(prov.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  aria-pressed={isSelected}
                  style={{
                    gridColumn: prov.col + 1,
                    gridRow: prov.row + 1
                  }}
                  className={`coverage-tile ${typeClass} ${isSelected ? 'is-selected' : ''}`}
                >
                  <span className="coverage-tile-code" aria-hidden="true">{prov.code}</span>
                  <span className="coverage-tile-name">{prov.id}</span>
                  <span className="sr-only"> Province — {prov.status}</span>
                  <span className="coverage-tile-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Province Detail Panel */}
        <div className="lg:col-span-5">
          <div
            className="p-6 rounded-lg bg-[#ffffff] dark:bg-[#131d18] border border-[#141c18]/15 dark:border-white/15 space-y-4 shadow-sm"
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`px-2.5 py-1 text-xs font-mono uppercase tracking-[0.12em] rounded ${
                  selected.type === 'branch'
                    ? 'bg-[#f5a623]/20 text-[#92400e] dark:text-[#fbbf24]'
                    : selected.type === 'hub'
                    ? 'bg-[#2563eb]/15 text-[#1b4192] dark:text-[#93c5fd]'
                    : 'bg-[#10b981]/15 text-[#047857] dark:text-[#34d399]'
                }`}
              >
                {selected.status}
              </span>
              <span className="text-xs font-mono text-[#141c18]/65 dark:text-white/65">
                {selected.code} / ZM
              </span>
            </div>

            <h3 className="text-2xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading">
              {selected.id} Province
            </h3>

            <div className="space-y-2.5 text-sm text-[#141c18]/85 dark:text-white/85">
              <p>
                <strong className="font-semibold text-[#141c18] dark:text-white">
                  Location / Dispatch:{' '}
                </strong>
                {selected.address}
              </p>
              <p>
                <strong className="font-semibold text-[#141c18] dark:text-white">
                  Available Services:{' '}
                </strong>
                {selected.services}
              </p>
              <p>
                <strong className="font-semibold text-[#141c18] dark:text-white">
                  Direct Line:{' '}
                </strong>
                <a
                  href={`tel:${SITE_FACTS.contact.primaryPhone}`}
                  className="hover:underline"
                >
                  {SITE_FACTS.contact.primaryPhoneDisplay}
                </a>
              </p>
            </div>

            <div className="pt-2">
              <Button
                type="button"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => openQuoteModal({ province: selected.id })}
              >
                <span>Request a quote for {selected.id}</span>
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-md bg-[#f3f1ea] dark:bg-[#0f1613] border border-[#141c18]/10 dark:border-white/10 text-sm text-[#141c18]/80 dark:text-white/80 space-y-1.5">
            <div className="font-mono uppercase tracking-[0.12em] text-xs text-[#141c18]/65 dark:text-white/65">
              Physical Offices &amp; Supply Network
            </div>
            <p>
              <strong>Lusaka HQ:</strong> {SITE_FACTS.branches[0].shortAddress}
            </p>
            <p>
              <strong>Muchinga Branch:</strong> {SITE_FACTS.branches[1].shortAddress}
            </p>
            {!compact ? (
              <p>
                <strong>Supply Network:</strong> {SITE_FACTS.supplyNetworkNote} (delivery to all 10 provinces).
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
