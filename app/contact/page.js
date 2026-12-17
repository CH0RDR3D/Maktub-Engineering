import ContactQuoteEmbed from '../../components/ContactQuoteEmbed';
import CoverageMap from '../../components/CoverageMap';
import SunriseBackdrop from '../../components/SunriseBackdrop';
import { SITE_FACTS } from '../../lib/siteFacts';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Maktub Engineering & General Supply Limited. Contact our Lusaka headquarters or Muchinga branch for civil construction quotes and procurement.',
  alternates: { canonical: '/contact' }
};

export default function ContactPage() {
  return (
    <div className="contact-page-container">
      {/* 1. PAGE HEADER */}
      <section className="page-hero-header overflow-hidden">
        <SunriseBackdrop variant='dawn' tone="adaptive" priority={true} />
        <div className="relative z-10 section-inner page-hero-inner">
          <h1 className="page-hero-title reveal">
            Let&apos;s Build Something <span>Great Together</span>
          </h1>
          <p className="page-hero-lead reveal">
            Have a project in mind, need heavy equipment supplies, or require tender quotations? Our engineering and supply team is ready to assist.
          </p>
        </div>
      </section>

      {/* 2. CONTACT CONTENT GRID */}
      <section className="section-padding">
        <div className="section-inner">

          <div className="contact-split-grid">
            <SunriseBackdrop variant='steel' fade='left' />
            {/* Left Column (Secondary on mobile): Direct Info & Locations */}
            <div className="contact-info-col order-2 lg:order-1 reveal-left">
              <h2 className="contact-col-title">
                Connect Directly With <span>Our Team</span>
              </h2>
              <p className="contact-col-sub">
                Reach us via phone, email, WhatsApp, or visit our offices in Lusaka and Muchinga Province.
              </p>

              <div className="contact-cards-stack">
                {/* Phone */}
                <div className="contact-card-item">
                  <div className="contact-card-icon">
                    <i className="ti ti-phone-call" aria-hidden="true" />
                  </div>
                  <div className="contact-card-detail">
                    <div className="flex items-center justify-between mb-1">
                      <div className="contact-card-label !mb-0">Direct Lines</div>
                    </div>
                    <div className="contact-card-value">
                      <a href={`tel:${SITE_FACTS.contact.primaryPhone}`} className="inline-flex items-center min-h-[44px]">{SITE_FACTS.contact.primaryPhoneDisplay}</a>
                    </div>
                    <div className="contact-card-value">
                      <a href={`tel:${SITE_FACTS.contact.secondaryPhone}`} className="inline-flex items-center min-h-[44px]">{SITE_FACTS.contact.secondaryPhoneDisplay}</a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-card-item">
                  <div className="contact-card-icon">
                    <i className="ti ti-mail" aria-hidden="true" />
                  </div>
                  <div className="contact-card-detail">
                    <div className="flex items-center justify-between mb-1">
                      <div className="contact-card-label !mb-0">Official Email</div>
                    </div>
                    <div className="contact-card-value">
                      <a href={`mailto:${SITE_FACTS.contact.email}`} className="inline-flex items-center min-h-[44px]">{SITE_FACTS.contact.email}</a>
                    </div>
                  </div>
                </div>

                {/* Lusaka HQ */}
                <div className="contact-card-item">
                  <div className="contact-card-icon gold">
                    <i className="ti ti-building" aria-hidden="true" />
                  </div>
                  <div className="contact-card-detail">
                    <div className="flex items-center justify-between mb-1">
                      <div className="contact-card-label !mb-0">{SITE_FACTS.branches[0].name}</div>
                    </div>
                    <div className="contact-card-value-text">
                      {SITE_FACTS.branches[0].street}, {SITE_FACTS.branches[0].city}, {SITE_FACTS.country}
                    </div>
                  </div>
                </div>

                {/* Muchinga */}
                <div className="contact-card-item">
                  <div className="contact-card-icon teal">
                    <i className="ti ti-map-pin" aria-hidden="true" />
                  </div>
                  <div className="contact-card-detail">
                    <div className="flex items-center justify-between mb-1">
                      <div className="contact-card-label !mb-0">{SITE_FACTS.branches[1].name}</div>
                    </div>
                    <div className="contact-card-value-text">
                      {SITE_FACTS.branches[1].street}, {SITE_FACTS.branches[1].province}, {SITE_FACTS.country}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fast Action Buttons */}
              <div className="contact-quick-actions">
                <a
                  href={SITE_FACTS.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-action"
                >
                  <i className="ti ti-brand-whatsapp" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={SITE_FACTS.branches[0].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-maps-action"
                >
                  <i className="ti ti-map-2" aria-hidden="true" />
                  <div>
                    <span>Woodgate House, Cairo Road, Lusaka</span>
                    <small>Open in Google Maps &rarr;</small>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column (Primary on mobile): Interactive Quote Builder */}
            <div className="contact-form-col order-1 lg:order-2 reveal-right">
              <ContactQuoteEmbed />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COVERAGE MAP */}
      <section className="relative overflow-hidden section-padding border-t border-[#141c18]/15 dark:border-white/15 bg-[#f3f1ea]/50 dark:bg-[#0f1613]/50">
        <SunriseBackdrop variant="embers" fade="right" />
        <div className="relative z-10 section-inner">
          <div className="section-header-center reveal">
            <h2 className="section-title">
              Offices &amp; <span>10-Province Dispatch</span>
            </h2>
            <p className="section-subtitle">
              Select any province below to view office or supply-hub coverage and request a province-specific quotation.
            </p>
          </div>
          <CoverageMap />
        </div>
      </section>
    </div>
  );
}
