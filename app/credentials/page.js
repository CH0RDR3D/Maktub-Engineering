import Link from 'next/link';
import SectionBackdrop from '../../components/SectionBackdrop';
import DownloadsStrip from '../../components/DownloadsStrip';
import SunriseBackdrop from '../../components/SunriseBackdrop';
import { SITE_FACTS } from '../../lib/siteFacts';

export const metadata = {
  title: 'Credentials & Certifications',
  description: 'Review Maktub Engineering statutory registrations, PACRA incorporation, EIZ license, NCC Grade 5 certificate, ZPPA vendor clearance, and compliance documents in Zambia.',
  alternates: { canonical: '/credentials' }
};

const CREDENTIALS = [
  {
    name: 'PACRA — Patents & Companies Registration Agency',
    detail: `Certificate of Incorporation as a Private Company Limited by Shares in Zambia. Reg No. ${SITE_FACTS.registrations.pacra.code}. Incorporated ${SITE_FACTS.incorporationLabel}.`,
    status: 'Permanent',
    statusType: 'success',
    icon: 'ti ti-building-bank',
    pdf: '/resources/pdf/MAKTUBPROFILE.pdf',
    pdfLabel: 'View Company Profile'
  },
  {
    name: 'Zambia Revenue Authority (ZRA)',
    detail: `Taxpayer Identification Number (${SITE_FACTS.registrations.zra.label}). Tax Clearance Certificate valid for public and private procurement. Registered for Turnover Tax and PAYE.`,
    status: 'Valid to Dec 2026',
    statusType: 'success',
    icon: 'ti ti-receipt-tax',
    pdf: '/resources/pdf/zracert.pdf',
    pdfLabel: 'View Tax Clearance'
  },
  {
    name: 'Engineering Institute of Zambia (EIZ)',
    detail: `Annual Practicing License 2026. Registered Engineering Organisation (R. Eng. O) authorized for Civil and Electrical/Electronics Engineering (EIZ No. ${SITE_FACTS.registrations.eiz.number}, Class ${SITE_FACTS.registrations.eiz.class}).`,
    status: 'Valid 2026',
    statusType: 'success',
    icon: 'ti ti-building-arch',
    pdf: '/resources/pdf/EIZ2026.pdf',
    pdfLabel: 'View EIZ License'
  },
  {
    name: 'National Council for Construction (NCC)',
    detail: `${SITE_FACTS.registrations.ncc.grades[0]} (General Civil Engineering Works), ${SITE_FACTS.registrations.ncc.grades[1]} (General Electrical & Telecoms), ${SITE_FACTS.registrations.ncc.grades[2]} (Roads & Earthworks).`,
    status: 'Valid to Dec 2026',
    statusType: 'success',
    icon: 'ti ti-crane',
    pdf: '/resources/pdf/ncc-cert.pdf',
    pdfLabel: 'View NCC Certificate'
  },
  {
    name: 'Zambia Public Procurement Authority (ZPPA)',
    detail: `Registered e-GP Supplier for public sector tenders. ${SITE_FACTS.registrations.zppa.ceec}. Registered for building materials, office equipment, and general supplies.`,
    status: 'Valid to Jun 2026',
    statusType: 'success',
    icon: 'ti ti-briefcase',
    pdf: '/resources/pdf/zppa-cert.pdf',
    pdfLabel: 'View ZPPA Certificate'
  },
  {
    name: 'Ministry of Defence — Approved Vendor',
    detail: `Vendor Identification Number (VIN: ${SITE_FACTS.registrations.mod.vin}). Security cleared to conduct procurement and infrastructure works with the Zambia Ministry of Defence.`,
    status: 'Valid to Dec 2026',
    statusType: 'success',
    icon: 'ti ti-shield',
    pdf: '/resources/pdf/MinOfDef-cert.pdf',
    pdfLabel: 'View Defence Clearance'
  },
  {
    name: 'Workers’ Compensation Fund Control Board',
    detail: `Employer Compliance Certificate (Account No. ${SITE_FACTS.registrations.workersComp.accountNo}). Registered and compliant with the statutory Workers’ Compensation Act No. 10 of 1999.`,
    status: 'Active / Registered',
    statusType: 'info',
    icon: 'ti ti-shield-heart',
    pdf: '/resources/pdf/WorkersCompensation2026.pdf',
    pdfLabel: 'View Workers Comp Cert'
  },
  {
    name: 'NAPSA — National Pension Scheme Authority',
    detail: `Employer Account No. ${SITE_FACTS.registrations.napsa.accountNo}. Compliance Certificate No. ${SITE_FACTS.registrations.napsa.certificateNo}. Ensuring full statutory pension contributions for all company personnel.`,
    status: 'Valid & Compliant',
    statusType: 'info',
    icon: 'ti ti-users',
    pdf: null,
    pdfLabel: null
  }
];

export default function CredentialsPage() {
  return (
    <div className="credentials-page-container">
      {/* 1. PAGE HEADER */}
      <section className="page-hero-header overflow-hidden">
        <SunriseBackdrop variant='sunrise' tone="adaptive" priority={true} />
        <div className="relative z-10 section-inner page-hero-inner">
          <h1 className="page-hero-title reveal">
            Registered &amp; <span>Fully Compliant</span>
          </h1>
          <p className="page-hero-lead reveal">
            Maktub Engineering &amp; General Supply Limited is registered with all relevant statutory and regulatory authorities in Zambia, upholding top tier engineering and procurement standards.
          </p>
        </div>
      </section>

      {/* 2. CREDENTIALS GRID */}
      <section className="section-padding">
        <div className="section-inner">
          <div className="section-header-center reveal">
            <h2 className="section-title">
              Official <span>Certifications &amp; Licenses</span>
            </h2>
            <p className="section-subtitle">
              Click any certificate card below to view or download the official verification documents.
            </p>
          </div>

          <div className="credentials-cards-grid">
            {CREDENTIALS.map((cred, idx) => (
              <div key={idx} className="credential-card reveal">
                <div className="credential-card-top">
                  <div className="flex items-center gap-3">
                    <div className="credential-icon-bubble">
                      <i className={cred.icon} aria-hidden="true" />
                    </div>
                  </div>
                  <span className={`credential-status-tag ${cred.statusType}`}>
                    <i className="ti ti-circle-check" aria-hidden="true" />
                    {cred.status}
                  </span>
                </div>

                <div className="credential-card-body">
                  <h3 className="credential-card-title">{cred.name}</h3>
                  <p className="credential-card-desc">{cred.detail}</p>
                </div>

                <div className="credential-card-footer">
                  {cred.pdf ? (
                    <a
                      href={cred.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credential-doc-link"
                      title={`Open ${cred.name} document`}
                    >
                      <i className="ti ti-file-type-pdf" aria-hidden="true" />
                      <span>{cred.pdfLabel || 'View Document'}</span>
                      <i className="ti ti-external-link external-arrow" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="credential-verified-tag">
                      <i className="ti ti-check" aria-hidden="true" />
                      <span>Verified On Record</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2b. TENDER DOWNLOADS & CHECKLIST */}
      <section className="relative overflow-hidden section-padding border-t border-[#141c18]/15 dark:border-white/15">
        <SunriseBackdrop variant="embers" fade="right" />
        <div className="relative z-10 section-inner">
          <div className="section-header-center reveal">
            <h2 className="section-title">
              Downloadable <span>Compliance Documents</span>
            </h2>
            <p className="section-subtitle">
              Direct PDF downloads of our company profile, tax clearance, practicing licenses, and statutory certificates.
            </p>
          </div>
          <DownloadsStrip />
        </div>
      </section>

      {/* 3. VERIFICATION BANNER */}
      <section data-sticky-hide="true" className="section-padding section-alt-bg">
        <div className="section-inner">
          <div className="rounded-xl bg-[#141c18] text-white border border-white/12 shadow-xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 reveal">
            <div className="space-y-3 max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white font-heading">Need Formal Tender Documentation?</h3>
              <p className="text-base text-white/85">
                If your procurement department requires certified true copies of our NCC certificate, EIZ practicing license, ZRA tax clearance, or CEEC citizen-ownership profile for tender evaluation, our compliance office will furnish them immediately.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/contact" className="maktub-btn maktub-btn-primary maktub-btn-lg">
                <i className="ti ti-mail" aria-hidden="true" />
                <span>Request Full Tender Dossier</span>
              </Link>
              <a href={`tel:${SITE_FACTS.contact.primaryPhone}`} className="maktub-btn maktub-btn-on-dark maktub-btn-lg">
                <i className="ti ti-phone" aria-hidden="true" />
                <span>Call Compliance Officer</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
