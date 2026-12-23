const TENDER_PACK_CHECKLIST = [
  'PACRA Certificate of Incorporation (Reg No. 120200000224)',
  'ZRA Tax Clearance Certificate (TPIN: 2558884909)',
  'EIZ Practicing License 2026 (Class C2)',
  'NCC Certificates (Grade 5 Cat C, Grade 6 Cat E, Grade 4 Cat R)',
  'ZPPA Supplier Registration & CEEC Category 2 Citizen-Owned Status',
  'Ministry of Defence Vendor Clearance (MOD/VIN/1238/23)',
  'Workers’ Compensation & NAPSA Statutory Compliance'
];

export default function DownloadsStrip() {
  return (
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
  );
}
