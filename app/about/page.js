import Link from 'next/link';
import SectionBackdrop from '../../components/SectionBackdrop';
import CoverageMap from '../../components/CoverageMap';
import SelectedProjects from '../../components/SelectedProjects';
import MediaFrame from '../../components/MediaFrame';
import SunriseBackdrop from '../../components/SunriseBackdrop';
import { SITE_FACTS } from '../../lib/siteFacts';
import Image from 'next/image';

export const metadata = {
  title: 'About Us',
  description: 'Discover Maktub Engineering & General Supply Limited — a proud Zambian-owned leader in civil construction, engineering, and supply services.',
  alternates: { canonical: '/about' }
};

const TIMELINE_EVENTS = [
  {
    year: SITE_FACTS.incorporationShort,
    dot: '2020',
    title: 'Company Incorporated',
    desc: `Maktub Engineering & General Supply Limited was incorporated as a Company Limited by Shares under the Companies Act of Zambia (Reg No. ${SITE_FACTS.registrations.pacra.code}).`
  },
  {
    year: 'February 2020',
    dot: '2020',
    title: 'ZRA Tax Registration',
    desc: `Registered with the Zambia Revenue Authority (${SITE_FACTS.registrations.zra.label}) and commenced statutory turnover tax and corporate compliance obligations.`
  },
  {
    year: 'December 2022',
    dot: '2022',
    title: 'EIZ Registered Engineering Organisation',
    desc: 'Formally accredited and certified by the Engineering Institute of Zambia (EIZ) as a Registered Engineering Organisation (R. Eng. O).'
  },
  {
    year: 'January 2025',
    dot: '2025',
    title: 'Ministry of Defence Approved Vendor',
    desc: `Renewed high-security clearance to conduct engineering and supply contracts with the Zambia Ministry of Defence (VIN: ${SITE_FACTS.registrations.mod.vin}).`
  },
  {
    year: '2026',
    dot: '2026',
    title: 'Practicing License & NCC Grade 5',
    desc: 'Authorized by the Engineering Registration Board & National Council for Construction (NCC Grade 5 Cat C, Grade 6 Cat E, Grade 4 Cat R) valid through 2026.'
  }
];

const LEADERS = [
  {
    name: 'Clive Muyunda',
    role: 'Chief Executive Officer',
    img: '/resources/clive_muyunda.webp',
    bio: 'Clive leads Maktub with over 10 years of experience in civil engineering and strategic procurement, driving the company’s commitment to engineering excellence and sustainable infrastructure across Zambia.',
    linkedin: 'https://linkedin.com/in/clive-muyunda',
    twitter: 'https://twitter.com/clive_muyunda',
    email: `mailto:${SITE_FACTS.contact.email}`
  },
  {
    name: 'Sydney Bwalya',
    role: 'Chief Operations Officer',
    img: '/resources/cydney_bwalya.webp',
    bio: 'Sydney oversees the firm’s diverse supply chain and project execution, ensuring that every delivery — from structural construction materials to institutional office equipment — meets Maktub’s rigorous standards.',
    linkedin: 'https://linkedin.com/in/cydney-bwalya',
    twitter: 'https://twitter.com/cydney_bwalya',
    email: `mailto:${SITE_FACTS.contact.email}`
  }
];

export default function AboutPage() {
  return (
    <div className="about-page-container">
      {/* 1. PAGE HEADER */}
      <section className="page-hero-header overflow-hidden border-b border-[#141c18]/15 dark:border-white/15">
        <Image src="/resources/aboutus2.jpg" alt="Maktub Engineering & General Supply Limited" fill className="object-cover" />
        <SunriseBackdrop variant='steel' fade='right' />
        <div className="relative z-10 section-inner page-hero-inner">
          {/* <div className="page-hero-badge reveal">
            <span className="font-mono">[ about US ]</span>
          </div> */}
          <h1 className="page-hero-title reveal">
            Building <span>Stronger Structures</span>, Empowering Zambian Growth
          </h1>
          <p className="page-hero-lead reveal">
            Since January 2020, Maktub Engineering &amp; General Supply Limited has combined technical engineering expertise with supply chain reliability to serve clients nationwide.
          </p>
        </div>
      </section>

      {/* 2. WHO WE ARE & MISSION / VISION */}
      <section className="section-padding">
        <div className="section-inner">
          <div className="two-col-grid">
            <div className="col-visual reveal-left">
              <div className="about-visual-banner">
                <div className="about-visual-inner">
                  <div className="about-big-mark">M</div>
                  <div className="about-pill-tag">[ EST. JAN 2020 / ZAMBIA ]</div>
                  <div className="about-visual-heading">
                    Civil Construction <br />
                    Equipment &amp; Supplies <br />
                    Green Solutions
                  </div>
                  <div className="about-visual-location">
                    <i className="ti ti-map-pin" aria-hidden="true" /> Lusaka &amp; Muchinga, Zambia
                  </div>
                </div>
              </div>
            </div>

            <div className="col-content reveal-right">
              <h2 className="section-title">
                A <span>Zambian-Owned</span> Partner Built on Reliability
              </h2>
              <p className="section-lead-text">
                Maktub Engineering &amp; General Supply Limited delivers integrated engineering solutions and dependable supply services to both public and private sector clients across Zambia.
              </p>
              <p className="section-body-text">
                Whether executing complex reinforced concrete building works, supplying industrial spares to remote sites, or outfitting schools and government departments with durable furniture, we pride ourselves on precision, safety, and strict deadline compliance.
              </p>

              {/* Mission & Vision Cards */}
              <div className="mv-cards-grid">
                <div className="mv-card">
                  <div className="mv-icon-wrap">
                    <i className="ti ti-rocket" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mv-card-title">Our Mission</h3>
                    <p className="mv-card-text">
                      To be a premier, dependable partner in construction, engineering, and supply industries by delivering high-caliber services tailored to client requirements.
                    </p>
                  </div>
                </div>

                <div className="mv-card">
                  <div className="mv-icon-wrap gold">
                    <i className="ti ti-eye" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mv-card-title">Our Vision</h3>
                    <p className="mv-card-text">
                      To be a leading provider of construction, engineering innovations, and general supplies throughout Southern Africa.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="section-padding section-alt-bg">
        <div className="section-inner">
          <div className="section-header-center reveal">
            <h2 className="section-title">
              Values That <span>Define Us</span>
            </h2>
            <p className="section-subtitle">
              Every project we undertake is anchored in four foundational pillars of professional conduct.
            </p>
          </div>

          <div className="values-grid-4">
            <div className="value-item-card reveal">
              <div className="flex items-center justify-between mb-4">
                <div className="value-icon gold !mb-0">
                  <i className="ti ti-star" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-neutral-400 font-semibold">[ 01 ]</span>
              </div>
              <h3 className="value-title">Quality</h3>
              <p className="value-desc">
                We never compromise on materials, structural integrity, or standards. Quality is the benchmark of every deliverable.
              </p>
            </div>

            <div className="value-item-card reveal">
              <div className="flex items-center justify-between mb-4">
                <div className="value-icon blue !mb-0">
                  <i className="ti ti-bulb" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-neutral-400 font-semibold">[ 02 ]</span>
              </div>
              <h3 className="value-title">Innovation</h3>
              <p className="value-desc">
                Adopting smart engineering practices, green technologies, and modern supply chain workflows for optimal efficiency.
              </p>
            </div>

            <div className="value-item-card reveal">
              <div className="flex items-center justify-between mb-4">
                <div className="value-icon green !mb-0">
                  <i className="ti ti-shield-check" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-neutral-400 font-semibold">[ 03 ]</span>
              </div>
              <h3 className="value-title">Integrity</h3>
              <p className="value-desc">
                Transparent operations, ethical compliance, clear contracts, and honest pricing across all client partnerships.
              </p>
            </div>

            <div className="value-item-card reveal">
              <div className="flex items-center justify-between mb-4">
                <div className="value-icon purple !mb-0">
                  <i className="ti ti-users" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-neutral-400 font-semibold">[ 04 ]</span>
              </div>
              <h3 className="value-title">Teamwork</h3>
              <p className="value-desc">
                Collaborating closely with clients, subcontractors, engineers, and community stakeholders for shared success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPANY TIMELINE */}
      <section className="section-padding">
        <div className="section-inner">
          <SunriseBackdrop variant="steel" fade="right" />
          <div className="section-header-center reveal">
            <h2 className="section-title">
              Our <span>Journey</span>
            </h2>
            <p className="section-subtitle">
              A track record of continuous regulatory compliance, capability expansion, and customer satisfaction.
            </p>
          </div>

          <div className="timeline-modern-wrap">
            {TIMELINE_EVENTS.map((item, idx) => (
              <div key={idx} className="timeline-row reveal">
                <div className="timeline-dot-col">
                  <div className="timeline-node">{item.dot}</div>
                  {idx < TIMELINE_EVENTS.length - 1 && <div className="timeline-connector-line" />}
                </div>
                <div className="timeline-card">
                  <div className="flex items-center justify-between mb-1">
                    <span className="timeline-date">{item.year}</span>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">[ 0{idx + 1} ]</span>
                  </div>
                  <h3 className="timeline-heading">{item.title}</h3>
                  <p className="timeline-text">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP TEAM */}
      {/* <section className="section-padding section-alt-bg">
        <div className="section-inner">
          <div className="section-header-center reveal">
            <span className="section-badge">
              [ 05 / EXECUTIVE GOVERNANCE ]
            </span>
            <h2 className="section-title">
              The <span>Visionaries</span> Behind Maktub
            </h2>
            <p className="section-subtitle">
              Experienced leaders steering engineering excellence, supply chain innovation, and client success across Zambia.
            </p>
          </div>

          <div className="leaders-grid">
            {LEADERS.map((leader, idx) => (
              <div key={idx} className="leader-card reveal">
                <div className="w-[120px] shrink-0">
                  <MediaFrame
                    src={leader.img}
                    alt={`${leader.name}, ${leader.role}`}
                    ratio="1:1"
                    objectPosition="top center"
                    sizes="120px"
                  />
                </div>

                <div className="leader-info">
                  <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#141c18]/65 dark:text-white/65 mb-1">[ EXEC 0{idx + 1} ]</div>
                  <h3 className="leader-name">{leader.name}</h3>
                  <div className="leader-role">{leader.role}</div>
                  <p className="leader-bio">{leader.bio}</p>

                  <div className="leader-social-links">
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leader-link-btn"
                      aria-label={`${leader.name}'s LinkedIn`}
                    >
                      <i className="ti ti-brand-linkedin" aria-hidden="true" />
                    </a>
                    <a
                      href={leader.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leader-link-btn"
                      aria-label={`${leader.name}'s X Profile`}
                    >
                      <i className="ti ti-brand-x" aria-hidden="true" />
                    </a>
                    <a
                      href={leader.email}
                      className="leader-link-btn"
                      aria-label={`Email ${leader.name}`}
                    >
                      <i className="ti ti-mail" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* 5b. COVERAGE MAP */}
      <section className="relative overflow-hidden section-padding border-t border-[#141c18]/15 dark:border-white/15">
        <SunriseBackdrop variant="embers" />
        <div className="relative z-10 section-inner">
          <div className="section-header-center reveal">
            <h2 className="section-title">
              Provincial <span>Coverage &amp; Branches</span>
            </h2>
            <p className="section-subtitle">
              Headquartered in Lusaka with a regional branch in Muchinga Province and nationwide delivery across all 10 provinces.
            </p>
          </div>
          <CoverageMap />
        </div>
      </section>

      {/* 5c. SELECTED PROJECTS (PLACEHOLDERS) */}
      {/* <section className="section-padding border-t border-[#141c18]/15 dark:border-white/15 bg-[#f3f1ea]/50 dark:bg-[#0f1613]/50">
        <div className="section-inner">
          <div className="section-header-center reveal">
            <span className="section-badge">[ 05b / SELECTED PROJECTS ]</span>
            <h2 className="section-title">
              Project <span>Showcase Slots</span>
            </h2>
            <p className="section-subtitle">
              Placeholder slots aligned with our active divisions, ready for verified project photography.
            </p>
          </div>
          <SelectedProjects />
        </div>
      </section> */}

      {/* 6. CTA */}
      <section data-sticky-hide="true" className="section-padding">
        <div className="section-inner">
          <div className="rounded-xl bg-[#141c18] text-white border border-white/12 shadow-xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 reveal">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white font-heading">
                Ready to Partner with a <span className="italic font-light font-editorial-heading text-[#fbbf24]">Certified Leader?</span>
              </h2>
              <p className="text-base text-white/85">
                Contact our Lusaka headquarters or Muchinga regional office to schedule a consultation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/contact" className="maktub-btn maktub-btn-primary maktub-btn-lg">
                <i className="ti ti-mail" aria-hidden="true" />
                <span>Contact Leadership</span>
              </Link>
              <Link href="/credentials" className="maktub-btn maktub-btn-on-dark maktub-btn-lg">
                <i className="ti ti-certificate" aria-hidden="true" />
                <span>Review Credentials</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
