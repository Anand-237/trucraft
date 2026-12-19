import React, { useRef, useState } from 'react';
import { CheckCircle2, ClipboardList, Send } from 'lucide-react';
import { PageTransition } from '../components/common/PageTransition';
import { KineticHeading } from '../components/common/KineticHeading';
import { MagneticButton } from '../components/common/MagneticButton';

interface QuoteFields {
  name: string;
  organization: string;
  email: string;
  phone: string;
  city: string;
  serviceCategory: string;
  areaSqFt: string;
  timeline: string;
  scopes: string[];
  notes: string;
}

type QuoteErrors = Partial<Record<'name' | 'email' | 'city', string>>;

const SCOPE_OPTIONS = [
  '2D/3D Architectural Concept & Space Planning',
  'Civil & Partition Works',
  'MEP, HVAC & Lighting Engineering',
  'Custom Joinery & Modular Workstations',
  'Specialized Lab Utility Fit-Out',
  'Full Turnkey Execution & Handover',
];

const FIELD_INPUT_CLASS =
  'mt-1 w-full rounded-lg border border-[#8CCCEB]/75 bg-[#EFF8FD] px-3 py-2 text-sm text-[#171717] focus:border-[#8CCCEB] focus:bg-white';

export function QuotePage() {
  const [form, setForm] = useState<QuoteFields>({
    name: '',
    organization: '',
    email: '',
    phone: '',
    city: '',
    serviceCategory: 'Turnkey Interior Solutions',
    areaSqFt: '',
    timeline: 'Within 1–3 Months',
    scopes: ['Full Turnkey Execution & Handover'],
    notes: '',
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);

  const toggleScope = (scope: string) => {
    setForm((prev) => ({
      ...prev,
      scopes: prev.scopes.includes(scope)
        ? prev.scopes.filter((s) => s !== scope)
        : [...prev.scopes, scope],
    }));
  };

  const validate = (field: keyof QuoteErrors, value: string): string | undefined => {
    if (field === 'name' && value.trim().length < 2) {
      return 'Please enter your full name.';
    }
    if (field === 'email') {
      if (!value.trim()) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Please enter a valid email address.';
      }
    }
    if (field === 'city' && value.trim().length < 2) {
      return 'Please enter the project city or site location.';
    }
    return undefined;
  };

  const handleFieldChange = (field: keyof QuoteFields, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      const errField = field as keyof QuoteErrors;
      if (!validate(errField, value)) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[errField];
          return copy;
        });
      }
    }
  };

  const handleBlur = (field: keyof QuoteErrors) => {
    const err = validate(field, form[field]);
    if (err) {
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: QuoteErrors = {};
    const nameErr = validate('name', form.name);
    const emailErr = validate('email', form.email);
    const cityErr = validate('city', form.city);
    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (cityErr) nextErrors.city = cityErr;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.city) cityRef.current?.focus();
      return;
    }

    setSubmitted(true);
    document.title = 'Quote Request Prepared | TRUCRAFT INTERIOR';
  };

  return (
    <PageTransition title="Get a Quote | TRUCRAFT INTERIOR">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="mx-auto max-w-4xl space-y-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              Project Estimate Brief
            </span>
            <KineticHeading
              as="h1"
              trigger="mount"
              baseDelay={0.1}
              segments={[
                { text: 'Start Your Project with' },
                { text: 'TRUCRAFT INTERIOR.', underline: true, underlineColor: '#8CCCEB' },
              ]}
              className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl"
            />
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#4A5568]">
              Share your environment category, approximate area, and required deliverables to
              initiate a tailored consultation and turnkey scope proposal.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-4xl rounded-[24px] border border-[#8CCCEB]/60 bg-white p-5 shadow-[0_20px_50px_-18px_rgba(23,23,23,0.09)] sm:p-8">
            {submitted ? (
              <div role="status" aria-live="polite" className="space-y-5 py-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DFF2FC] text-[#171717]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#171717]">
                  Quote Brief Prepared for {form.name}
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5568]">
                  Your project brief for <strong>{form.serviceCategory}</strong> in{' '}
                  <strong>{form.city}</strong> has been validated. Connect a backend submission
                  endpoint when deploying to dispatch quote requests to your team inbox/CRM.
                </p>

                <div className="rounded-2xl border border-[#8CCCEB]/55 bg-[#EFF8FD] p-5 text-xs space-y-1.5 text-[#171717]">
                  <p className="font-mono font-semibold uppercase text-[#171717]">Brief Summary</p>
                  <p>Category: {form.serviceCategory}</p>
                  <p>Target Timeline: {form.timeline}</p>
                  <p>Area: {form.areaSqFt || 'Not specified'}</p>
                  <p>Selected Scopes: {form.scopes.join(', ') || 'General Consultation'}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[48px] rounded-full border border-[#8CCCEB] px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-[#EFF8FD]"
                >
                  Modify Quote Brief
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="quote-form-title"
                className="space-y-6"
              >
                <div className="flex items-center gap-3 border-b border-[#8CCCEB]/45 pb-3.5">
                  <ClipboardList className="h-5 w-5 text-[#171717]" aria-hidden="true" />
                  <h2 id="quote-form-title" className="text-lg font-bold text-[#171717] sm:text-xl">
                    Project Scope &amp; Contact Details
                  </h2>
                </div>

                {/* Contact Row */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                      Full Name <span aria-hidden="true" className="text-[#A60000]">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'quote-name-err' : undefined}
                      className={FIELD_INPUT_CLASS}
                    />
                    {errors.name && (
                      <p id="quote-name-err" role="alert" className="mt-1 text-xs font-medium text-[#A60000]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quote-org" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                      Company / Residence Name
                    </label>
                    <input
                      id="quote-org"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      value={form.organization}
                      onChange={(e) => handleFieldChange('organization', e.target.value)}
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-email" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                      Email Address <span aria-hidden="true" className="text-[#A60000]">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'quote-email-err' : undefined}
                      className={FIELD_INPUT_CLASS}
                    />
                    {errors.email && (
                      <p id="quote-email-err" role="alert" className="mt-1 text-xs font-medium text-[#A60000]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quote-city" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                      Site City / Location <span aria-hidden="true" className="text-[#A60000]">*</span>
                    </label>
                    <input
                      ref={cityRef}
                      id="quote-city"
                      name="city"
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      onBlur={() => handleBlur('city')}
                      aria-invalid={errors.city ? 'true' : undefined}
                      aria-describedby={errors.city ? 'quote-city-err' : undefined}
                      className={FIELD_INPUT_CLASS}
                    />
                    {errors.city && (
                      <p id="quote-city-err" role="alert" className="mt-1 text-xs font-medium text-[#A60000]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service Category Radio Group (2-5 options -> visible radios per guidance) */}
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-semibold text-[#171717] sm:text-sm">
                    Primary Service Category
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {[
                      'Turnkey Interior Solutions',
                      'Corporate & IT Interiors',
                      'Glass Partitions & Acoustic Cabins',
                      'Custom Millwork & Collaborative Huddle Rooms',
                    ].map((cat) => (
                      <label
                        key={cat}
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                          form.serviceCategory === cat
                            ? 'border-[#8CCCEB] bg-[#DFF2FC] text-[#171717]'
                            : 'border-[#8CCCEB]/45 bg-[#EFF8FD] text-[#171717]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="serviceCategory"
                          value={cat}
                          checked={form.serviceCategory === cat}
                          onChange={(e) => handleFieldChange('serviceCategory', e.target.value)}
                          className="h-4 w-4 accent-[#8CCCEB]"
                        />
                        <span>{cat}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Area & Timeline */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-area" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                      Approximate Area (Sq. Ft.)
                    </label>
                    <input
                      id="quote-area"
                      name="areaSqFt"
                      type="text"
                      inputMode="numeric"
                      value={form.areaSqFt}
                      onChange={(e) => handleFieldChange('areaSqFt', e.target.value)}
                      placeholder="e.g. 5,000 sq. ft."
                      className={FIELD_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-timeline" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                      Target Project Start
                    </label>
                    <select
                      id="quote-timeline"
                      name="timeline"
                      value={form.timeline}
                      onChange={(e) => handleFieldChange('timeline', e.target.value)}
                      className={FIELD_INPUT_CLASS}
                    >
                      <option value="Immediate (Within 30 Days)">Immediate (Within 30 Days)</option>
                      <option value="Within 1–3 Months">Within 1–3 Months</option>
                      <option value="3–6 Months Planning">3–6 Months Planning</option>
                      <option value="Exploratory Budgeting">Exploratory Budgeting</option>
                    </select>
                  </div>
                </div>

                {/* Scope Checkboxes */}
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-semibold text-[#171717] sm:text-sm">
                    Required Scope Disciplines
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SCOPE_OPTIONS.map((scope) => {
                      const checked = form.scopes.includes(scope);
                      return (
                        <label
                          key={scope}
                          className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors sm:text-sm ${
                            checked
                              ? 'border-[#8CCCEB] bg-[#DFF2FC] text-[#171717] font-medium'
                              : 'border-[#8CCCEB]/45 bg-[#EFF8FD] text-[#171717]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="scopes"
                            value={scope}
                            checked={checked}
                            onChange={() => toggleScope(scope)}
                            className="h-4 w-4 accent-[#8CCCEB]"
                          />
                          <span>{scope}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                    Additional Specifications or Floorplan Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    className={FIELD_INPUT_CLASS}
                  />
                </div>

                <MagneticButton type="submit" variant="primary" className="w-full justify-center sm:w-auto">
                  <span>Request Tailored Quote</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

