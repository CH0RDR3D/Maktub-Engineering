import { SITE_FACTS } from '../lib/siteFacts';

const TENDER_PACK_CHECKLIST = [
  'PACRA Certificate of Incorporation (Reg No. 120200000224)',
  'ZRA Tax Clearance Certificate (TPIN: 2558884909)',
  'EIZ Practicing License 2026 (Class C2)',
  'NCC Certificates (Grade 5 Cat C, Grade 6 Cat E, Grade 4 Cat R)',
  'ZPPA Supplier Registration & CEEC Category 2 Citizen-Owned Status',
  'Ministry of Defence Vendor Clearance (MOD/VIN/1238/23)',
  'Workers’ Compensation & NAPSA Statutory Compliance'
];

export default function DownloadsStrip({ compact = false }) {
  const docs = compact
    ? SITE_FACTS.downloads.filter((d) => d.featured)
    : SITE_FACTS.downloads;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {docs.map((doc) => (
          <a
            key={doc.id}
            href={doc.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Open ${doc.title} (${doc.fileType}, ${doc.sizeLabel})`}
            className="p-4 rounded-md bg-[#ffffff] dark:bg-[#131d18] border border-[#141c18]/15 dark:border-white/15 hover:border-[#f5a623] transition-colors flex flex-col justify-between gap-4 group"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#059669] dark:text-[#34d399]">
                <span>{doc.category}</span>
                <span className="px-1.5 py-0.5 rounded bg-[#141c18]/5 dark:bg-white/10 text-[#141c18]/75 dark:text-white/80">
                  {doc.fileType}
                  {/* &bull; {doc.sizeLabel} */}
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#141c18] dark:text-white group-hover:text-[#d4891a] dark:group-hover:text-[#fbbf24] transition-colors">
                {doc.title}
              </h3>
            </div>

            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#141c18]/70 dark:text-white/70 pt-2 border-t border-[#141c18]/10 dark:border-white/10">
              <span>Download PDF</span>
              <i className="ti ti-download" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>

      {!compact ? (
        <div className="p-6 rounded-lg bg-[#f3f1ea] dark:bg-[#0f1613] border border-[#141c18]/15 dark:border-white/15">
          <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading mb-4">
            Included in Every Tender Pack
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-[#141c18]/85 dark:text-white/85">
            {TENDER_PACK_CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <i
                  className="ti ti-circle-check text-[#059669] dark:text-[#34d399] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
