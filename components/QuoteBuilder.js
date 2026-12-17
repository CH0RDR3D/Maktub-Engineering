'use client';

import { useMemo, useState } from 'react';
import { SERVICE_CATEGORIES } from '../lib/serviceCategories';
import { SITE_FACTS } from '../lib/siteFacts';
import { Button } from './Button';

export const ZAMBIAN_PROVINCES = [
  'Lusaka',
  'Copperbelt',
  'Muchinga',
  'Central',
  'Eastern',
  'Luapula',
  'Northern',
  'North-Western',
  'Southern',
  'Western'
];

const CLIENT_TYPES = [
  'Government ministry or agency',
  'NGO or development partner',
  'Private company',
  'School or institution',
  'Other'
];

const TIMELINES = [
  'Urgent (under 2 weeks)',
  '1 to 3 months',
  'Planning stage'
];

const STEPS = [
  { num: 1, title: 'What do you need?' },
  { num: 2, title: 'Who are you?' },
  { num: 3, title: 'Where is the site?' },
  { num: 4, title: 'Timeline & scale' },
  { num: 5, title: 'Tender / RFQ details' },
  { num: 6, title: 'Your contact details' }
];

const SERVICE_TITLE_BY_ID = new Map(SERVICE_CATEGORIES.map((s) => [s.id, s.title]));

export default function QuoteBuilder({
  initialServiceId = '',
  initialProvince = '',
  inline = false,
  onClose
}) {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState(() =>
    initialServiceId && SERVICE_TITLE_BY_ID.has(initialServiceId) ? [initialServiceId] : []
  );
  const [clientType, setClientType] = useState('');
  const [province, setProvince] = useState(
    initialProvince && ZAMBIAN_PROVINCES.includes(initialProvince) ? initialProvince : ''
  );
  const [town, setTown] = useState('');
  const [timeline, setTimeline] = useState('');
  const [note, setNote] = useState('');
  const [tenderRef, setTenderRef] = useState('');
  const [deadline, setDeadline] = useState('');
  const [contactName, setContactName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [contactReach, setContactReach] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedServiceNames = useMemo(
    () => services.map((id) => SERVICE_TITLE_BY_ID.get(id)).filter(Boolean),
    [services]
  );

  const toggleService = (id) => {
    setServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrorMsg('');
  };

  const summaryMessage = useMemo(() => {
    const lines = ['Hello Maktub Engineering, I would like to request a quote:'];
    if (selectedServiceNames.length > 0) {
      lines.push(`- Services: ${selectedServiceNames.join(', ')}`);
    }
    if (clientType) {
      lines.push(`- Client type: ${clientType}`);
    }
    if (province || town.trim()) {
      const loc = [town.trim(), province ? `${province} Province` : '']
        .filter(Boolean)
        .join(', ');
      lines.push(`- Location: ${loc}`);
    }
    if (timeline) {
      lines.push(`- Timeline: ${timeline}`);
    }
    if (tenderRef.trim()) {
      lines.push(`- Tender / RFQ Ref: ${tenderRef.trim()}`);
    }
    if (deadline.trim()) {
      lines.push(`- Submission deadline: ${deadline.trim()}`);
    }
    if (note.trim()) {
      lines.push(`- Scope note: ${note.trim()}`);
    }
    if (contactName.trim() || organisation.trim() || contactReach.trim()) {
      const who = [contactName.trim(), organisation.trim()].filter(Boolean).join(' — ');
      if (who) lines.push(`- From: ${who}`);
      if (contactReach.trim()) lines.push(`- Reach me at: ${contactReach.trim()}`);
    }
    return lines.join('\n');
  }, [
    selectedServiceNames,
    clientType,
    province,
    town,
    timeline,
    tenderRef,
    deadline,
    note,
    contactName,
    organisation,
    contactReach
  ]);

  const validateBeforeSend = () => {
    if (services.length === 0) {
      setStep(1);
      setErrorMsg('Please select at least one service category.');
      return false;
    }
    if (!contactName.trim() || !contactReach.trim()) {
      setStep(6);
      setErrorMsg('Please enter your name and a phone number or email address.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleNext = () => {
    if (step === 1 && services.length === 0) {
      setErrorMsg('Select at least one service to continue.');
      return;
    }
    setErrorMsg('');
    setStep((prev) => Math.min(prev + 1, STEPS.length));
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const whatsappHref = `https://wa.me/${SITE_FACTS.contact.whatsappNumber}?text=${encodeURIComponent(
    summaryMessage
  )}`;

  const handleEmailClick = (e) => {
    if (!validateBeforeSend()) {
      e.preventDefault();
      return;
    }
    const svcPart =
      selectedServiceNames.length > 0
        ? selectedServiceNames.slice(0, 2).join(', ')
        : 'General Engineering';
    const provPart = province ? ` (${province})` : '';
    const subject = `Quote request: ${svcPart}${provPart}`;
    const mailtoUrl = `mailto:${SITE_FACTS.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(summaryMessage)}`;
    window.location.href = mailtoUrl;
  };

  const handleWhatsAppClick = (e) => {
    if (!validateBeforeSend()) {
      e.preventDefault();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg('Could not copy automatically. Please select and copy from the summary.');
    }
  };

  return (
    <div className={`quote-builder-root ${inline ? 'quote-builder-inline' : ''}`}>
      {/* Header */}
      <div className="quote-builder-header">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading">
            Build Your Project Brief
          </h2>
        </div>
        {!inline && onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="quote-builder-close"
            aria-label="Close quote builder"
          >
            <i className="ti ti-x" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Progress Bar & Live Region */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.16em] text-[#141c18]/70 dark:text-white/70 mb-2">
          <span aria-live="polite">
            Step {step} of {STEPS.length}: {STEPS[step - 1].title}
          </span>
          <span>{Math.round((step / STEPS.length) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#141c18]/10 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#f5a623] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${step / STEPS.length})` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Summary Card (top on mobile, side on desktop) */}
        <aside
          className="lg:col-span-5 lg:order-2 p-4 sm:p-5 rounded-md bg-[#f3f1ea] dark:bg-[#0f1613] border border-[#141c18]/15 dark:border-white/15 space-y-3"
          aria-label="Live Quote Summary"
        >
          <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#141c18]/70 dark:text-white/70">
            Live Brief Summary
          </div>
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[#141c18]/65 dark:text-white/65">
                Services
              </dt>
              <dd className="font-medium text-[#141c18] dark:text-white">
                {selectedServiceNames.length > 0
                  ? selectedServiceNames.join(', ')
                  : 'None selected yet'}
              </dd>
            </div>
            {clientType ? (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#141c18]/65 dark:text-white/65">
                  Organisation Type
                </dt>
                <dd>{clientType}</dd>
              </div>
            ) : null}
            {province || town.trim() ? (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#141c18]/65 dark:text-white/65">
                  Location
                </dt>
                <dd>{[town.trim(), province].filter(Boolean).join(', ')}</dd>
              </div>
            ) : null}
            {timeline ? (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#141c18]/65 dark:text-white/65">
                  Timeline
                </dt>
                <dd>{timeline}</dd>
              </div>
            ) : null}
            {tenderRef.trim() || deadline.trim() ? (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-[#d4891a] dark:text-[#fbbf24]">
                  Tender / RFQ
                </dt>
                <dd>
                  {[tenderRef.trim(), deadline.trim() ? `Due: ${deadline.trim()}` : '']
                    .filter(Boolean)
                    .join(' · ')}
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>

        {/* Interactive Step Form */}
        <div className="lg:col-span-7 lg:order-1 space-y-5">
          {step === 1 ? (
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-[#141c18] dark:text-white">
                Select one or more services you need:
              </legend>
              <div className="flex flex-wrap gap-2">
                {SERVICE_CATEGORIES.map((svc) => {
                  const selected = services.includes(svc.id);
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleService(svc.id)}
                      className={`qb-chip ${selected ? 'is-selected' : ''}`}
                    >
                      {svc.title}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {step === 2 ? (
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-[#141c18] dark:text-white">
                Which best describes your organisation?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CLIENT_TYPES.map((type) => {
                  const selected = clientType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setClientType(type)}
                      className={`qb-option-card ${selected ? 'is-selected' : ''}`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="qb-province"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Province
                </label>
                <select
                  id="qb-province"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="qb-input"
                >
                  <option value="">Select province (optional)</option>
                  {ZAMBIAN_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov} Province
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="qb-town"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Town or site name (optional)
                </label>
                <input
                  id="qb-town"
                  type="text"
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  placeholder="e.g. Lusaka CBD, Mpika, Kitwe"
                  className="qb-input"
                />
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-4">
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-semibold text-[#141c18] dark:text-white">
                  Expected timeline
                </legend>
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((tl) => {
                    const selected = timeline === tl;
                    return (
                      <button
                        key={tl}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setTimeline(tl)}
                        className={`qb-chip ${selected ? 'is-selected' : ''}`}
                      >
                        {tl}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div>
                <label
                  htmlFor="qb-note"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Brief scope or quantity note (optional)
                </label>
                <textarea
                  id="qb-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. 120 school desks, road grading 15 km, or equipment servicing"
                  className="qb-input"
                />
              </div>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="space-y-4">
              <p className="text-xs text-[#141c18]/75 dark:text-white/75">
                For formal tenders or RFQs, include the reference and closing date so our compliance desk can prioritize it.
              </p>
              <div>
                <label
                  htmlFor="qb-tender-ref"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Tender / RFQ reference number (optional)
                </label>
                <input
                  id="qb-tender-ref"
                  type="text"
                  value={tenderRef}
                  onChange={(e) => setTenderRef(e.target.value)}
                  placeholder="e.g. ZPPA/RFQ/2026/0412"
                  className="qb-input"
                />
              </div>
              <div>
                <label
                  htmlFor="qb-deadline"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Submission deadline (optional)
                </label>
                <input
                  id="qb-deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="qb-input"
                />
              </div>
            </div>
          ) : null}

          {step === 6 ? (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="qb-name"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Your name <span className="text-[#d4891a]">*</span>
                </label>
                <input
                  id="qb-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => {
                    setContactName(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Full name"
                  className="qb-input"
                />
              </div>
              <div>
                <label
                  htmlFor="qb-org"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Organisation / Ministry / Company (optional)
                </label>
                <input
                  id="qb-org"
                  type="text"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Organisation name"
                  className="qb-input"
                />
              </div>
              <div>
                <label
                  htmlFor="qb-reach"
                  className="block text-sm font-semibold text-[#141c18] dark:text-white mb-1.5"
                >
                  Phone number or email <span className="text-[#d4891a]">*</span>
                </label>
                <input
                  id="qb-reach"
                  type="text"
                  required
                  value={contactReach}
                  onChange={(e) => {
                    setContactReach(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="+260... or name@organisation.zm"
                  className="qb-input"
                />
              </div>
            </div>
          ) : null}

          {errorMsg ? (
            <div
              role="alert"
              className="p-3 rounded text-xs font-medium bg-[#ef4444]/10 border border-[#ef4444]/30 text-[#b91c1c] dark:text-[#fca5a5]"
            >
              {errorMsg}
            </div>
          ) : null}

          {/* Navigation & Final Send Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#141c18]/15 dark:border-white/15">
            <div className="flex items-center gap-2">
              {step > 1 ? (
                <Button type="button" variant="secondary" size="sm" onClick={handleBack}>
                  <i className="ti ti-arrow-left" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              ) : null}
              {step < STEPS.length ? (
                <Button type="button" variant="primary" size="md" onClick={handleNext}>
                  <span>Next</span>
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </Button>
              ) : null}
            </div>

            {step === STEPS.length ? (
              <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="maktub-btn maktub-btn-whatsapp maktub-btn-md flex-1 sm:flex-initial"
                >
                  <i className="ti ti-brand-whatsapp" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <Button type="button" variant="primary" size="md" onClick={handleEmailClick}>
                  <i className="ti ti-mail" aria-hidden="true" />
                  <span>Send by email</span>
                </Button>
                <Button type="button" variant="secondary" size="md" onClick={handleCopy}>
                  <i className="ti ti-copy" aria-hidden="true" />
                  <span>{copied ? 'Copied!' : 'Copy message'}</span>
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
