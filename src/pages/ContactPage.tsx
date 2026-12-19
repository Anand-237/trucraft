import React, { useRef, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { BrandLogo } from '../components/common/BrandLogo';
import { KineticHeading } from '../components/common/KineticHeading';
import { PageTransition } from '../components/common/PageTransition';
import { MagneticButton } from '../components/common/MagneticButton';

interface ContactFields {
  fullName: string;
  email: string;
  phone: string;
  environment: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof ContactFields, string>>;

const CONTACT_INPUT_CLASS =
  'mt-1 w-full rounded-lg border border-[#8CCCEB]/75 bg-[#EFF8FD] px-3 py-2 text-sm text-[#171717] transition-colors focus:border-[#8CCCEB] focus:bg-white';

export function ContactPage() {
  const [values, setValues] = useState<ContactFields>({
    fullName: '',
    email: '',
    phone: '',
    environment: 'Corporate & IT',
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: keyof ContactFields, val: string): string | undefined => {
    if (field === 'fullName' && val.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (field === 'email') {
      if (!val.trim()) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
        return 'Please enter a valid email address (for example, name@company.com).';
      }
    }
    if (field === 'message' && val.trim().length < 10) {
      return 'Please describe your inquiry in at least 10 characters.';
    }
    return undefined;
  };

  const handleChange = (field: keyof ContactFields, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      const nextErr = validateField(field, val);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  };

  const handleBlur = (field: keyof ContactFields) => {
    const val = values[field];
    if (!val && field !== 'fullName' && field !== 'email' && field !== 'message') return;
    const err = validateField(field, val);
    if (err) {
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    const nameErr = validateField('fullName', values.fullName);
    const emailErr = validateField('email', values.email);
    const msgErr = validateField('message', values.message);
    if (nameErr) nextErrors.fullName = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (msgErr) nextErrors.message = msgErr;

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitted(true);
    document.title = 'Inquiry Prepared | TRUCRAFT INTERIOR';
  };

  return (
    <PageTransition title="Contact Us | TRUCRAFT INTERIOR">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
            Contact Us
          </span>
          <KineticHeading
            as="h1"
            trigger="mount"
            baseDelay={0.1}
            segments={[
              { text: 'Let’s Discuss Your' },
              { text: 'Next Space.', underline: true, underlineColor: '#8CCCEB' },
            ]}
            className="mt-5 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A5568]">
            Reach out to TRUCRAFT INTERIOR for consultations, site assessments, or turnkey project
            inquiries.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Contact Details (Clearly Labeled Placeholders) */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#8CCCEB]/60 bg-white p-6 shadow-[0_18px_42px_-16px_rgba(23,23,23,0.08)] sm:p-8">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3.5 border-b border-[#8CCCEB]/45 pb-4">
                    <BrandLogo size="sm" />
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.04em] text-[#171717]">
                        {BRAND.legalName}
                      </p>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2D3748]">
                        {BRAND.tagline}
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="rounded-full bg-[#F5CE22]/35 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#171717]">
                      Client Contact Placeholders
                    </span>
                    <h2 className="mt-3 text-xl font-bold text-[#171717]">
                      Office &amp; Direct Channels
                    </h2>
                    <p className="mt-1 text-xs text-[#4A5568]">
                      Official phone, address, and email details below are clearly marked placeholders
                      pending client confirmation.
                    </p>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#171717]">Office Address</p>
                        <p className="text-[#4A5568]">{BRAND.contactPlaceholders.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#171717]">Telephone</p>
                        <p className="text-[#4A5568]">{BRAND.contactPlaceholders.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#171717]">WhatsApp Business</p>
                        <p className="text-[#4A5568]">{BRAND.contactPlaceholders.whatsappDisplay}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#171717]">Email</p>
                        <p className="break-all text-[#4A5568]">{BRAND.contactPlaceholders.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#171717]">Working Hours</p>
                        <p className="text-[#4A5568]">{BRAND.contactPlaceholders.hours}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Accessible Contact Form */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col rounded-[24px] border border-[#8CCCEB]/60 bg-white p-6 shadow-[0_18px_42px_-16px_rgba(23,23,23,0.08)] sm:p-8">
                {submitted ? (
                  <div role="status" aria-live="polite" className="space-y-4 py-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DFF2FC] text-[#171717]">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#171717]">
                      Thank You, {values.fullName}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#4A5568]">
                      Your inquiry for <strong>{values.environment}</strong> has been validated and
                      prepared in this frontend preview. Connect your preferred backend API or email
                      webhook endpoint to dispatch submissions directly to TRUCRAFT INTERIOR.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setValues({
                          fullName: '',
                          email: '',
                          phone: '',
                          environment: 'Corporate & IT',
                          message: '',
                        });
                      }}
                      className="min-h-[48px] rounded-full border border-[#8CCCEB] px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-[#EFF8FD]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    aria-labelledby="contact-form-heading"
                    className="flex flex-1 flex-col justify-between space-y-5"
                  >
                    <div className="space-y-5">
                      <div className="border-b border-[#8CCCEB]/45 pb-4">
                        <h2 id="contact-form-heading" className="text-xl font-bold text-[#171717] sm:text-2xl">
                          Send an Inquiry
                        </h2>
                      </div>

                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                          Full Name <span aria-hidden="true" className="text-[#A60000]">*</span>
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          onBlur={() => handleBlur('fullName')}
                          aria-invalid={errors.fullName ? 'true' : undefined}
                          aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                          className={CONTACT_INPUT_CLASS}
                        />
                        {errors.fullName && (
                          <p id="contact-name-error" role="alert" className="mt-1 text-xs font-medium text-[#A60000]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                            Email Address <span aria-hidden="true" className="text-[#A60000]">*</span>
                          </label>
                          <input
                            ref={emailRef}
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            value={values.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            onBlur={() => handleBlur('email')}
                            aria-invalid={errors.email ? 'true' : undefined}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            className={CONTACT_INPUT_CLASS}
                          />
                          {errors.email && (
                            <p id="contact-email-error" role="alert" className="mt-1 text-xs font-medium text-[#A60000]">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                            Phone Number (Optional)
                          </label>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            value={values.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            className={CONTACT_INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <fieldset className="space-y-2">
                        <legend className="text-xs font-semibold text-[#171717] sm:text-sm">
                          Environment Type
                        </legend>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {[
                            'Corporate & IT',
                            'Glass Partitions & Acoustic Cabins',
                            'Custom Millwork & Huddle Rooms',
                            'Turnkey Full Project',
                          ].map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                                values.environment === opt
                                  ? 'border-[#8CCCEB] bg-[#DFF2FC] text-[#171717]'
                                  : 'border-[#8CCCEB]/45 bg-[#EFF8FD] text-[#171717]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="environment"
                                value={opt}
                                checked={values.environment === opt}
                                onChange={(e) => handleChange('environment', e.target.value)}
                                className="h-4 w-4 accent-[#8CCCEB]"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#171717] sm:text-sm">
                          Project Brief or Message <span aria-hidden="true" className="text-[#A60000]">*</span>
                        </label>
                        <p id="contact-message-hint" className="mt-0.5 text-xs text-[#4A5568]">
                          Include approximate location, space type, or key requirements (minimum 10 characters).
                        </p>
                        <textarea
                          ref={messageRef}
                          id="contact-message"
                          name="message"
                          rows={3}
                          required
                          value={values.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          onBlur={() => handleBlur('message')}
                          aria-invalid={errors.message ? 'true' : undefined}
                          aria-describedby={
                            errors.message
                              ? 'contact-message-hint contact-message-error'
                              : 'contact-message-hint'
                          }
                          className={CONTACT_INPUT_CLASS}
                        />
                        {errors.message && (
                          <p id="contact-message-error" role="alert" className="mt-1 text-xs font-medium text-[#A60000]">
                            {errors.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-1">
                      <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                        <span>Submit Inquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

