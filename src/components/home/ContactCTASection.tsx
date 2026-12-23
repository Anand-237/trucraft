import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { BrandLogo } from '../common/BrandLogo';
import { KineticHeading } from '../common/KineticHeading';
import { MagneticButton } from '../common/MagneticButton';

export function ContactCTASection() {
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [waMessage, setWaMessage] = useState(
    'Hello TRUCRAFT INTERIOR team, I would like to discuss an upcoming interior project.'
  );
  const [copied, setCopied] = useState(false);

  const openWhatsAppModal = () => {
    setCopied(false);
    dialogRef.current?.showModal();
  };

  const closeWhatsAppModal = () => {
    dialogRef.current?.close();
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[24px] border border-[#8CCCEB]/75 bg-gradient-to-br from-[#EFF8FD] via-[#DFF2FC] to-[#FFFFFF] p-6 shadow-[0_22px_54px_-20px_rgba(23,23,23,0.1)] sm:rounded-[32px] sm:p-12 lg:p-16"
        >
          <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

          {/* Soft Architectural Interior Vignette on Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 overflow-hidden lg:block"
          >
            <img
              src={BRAND.ctaVignetteImage}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#DFF2FC] via-[#DFF2FC]/65 to-transparent" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[#8CCCEB]/65 bg-white/95 px-4 py-2.5 shadow-xs">
              <BrandLogo size="xs" />
              <span className="hidden h-6 w-px bg-[#8CCCEB]/65 sm:inline-block" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[0.04em] text-[#171717] sm:text-sm">
                {BRAND.legalName}
              </span>
            </div>

            <KineticHeading
              as="h2"
              trigger="inView"
              segments={[
                { text: 'Let’s Create Something' },
                { text: 'Exceptional.', underline: true, underlineColor: '#8CCCEB' },
              ]}
              className="text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#171717] sm:text-5xl"
            />

            <p className="max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
              Planning a corporate campus, IT office, specialized laboratory, or bespoke residential
              space? Connect with TRUCRAFT INTERIOR for end-to-end design and turnkey execution.
            </p>

            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <MagneticButton to="/contact" variant="primary" className="w-full justify-center sm:w-auto">
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton to="/quote" variant="outline" className="w-full justify-center sm:w-auto">
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4 text-[#A60000]" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton onClick={openWhatsAppModal} variant="secondary" className="w-full justify-center sm:w-auto">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Inquiry</span>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Native Accessible <dialog> for WhatsApp Contact Option */}
      <dialog
        ref={dialogRef}
        aria-labelledby="whatsapp-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[24px] border border-[#8CCCEB] bg-white p-6 text-[#171717] shadow-2xl backdrop:bg-[#171717]/30 backdrop:backdrop-blur-xs sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4A5568]">
              Direct Messaging Setup
            </span>
            <h3 id="whatsapp-dialog-title" className="mt-1 text-xl font-bold text-[#171717]">
              WhatsApp Contact Option
            </h3>
          </div>
          <button
            type="button"
            onClick={closeWhatsAppModal}
            aria-label="Close WhatsApp dialog"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8CCCEB] text-[#171717] hover:bg-[#EFF8FD]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
          Connect with <strong>{BRAND.contactPlaceholders.contactName}</strong> on WhatsApp at{' '}
          <span className="font-mono text-xs text-[#171717]">
            {BRAND.contactPlaceholders.whatsappDisplay}
          </span>{' '}
          or email{' '}
          <a
            href={BRAND.contactPlaceholders.emailHref}
            className="font-semibold text-[#171717] underline decoration-[#8CCCEB]"
          >
            {BRAND.contactPlaceholders.email}
          </a>
          . Prepare your message below and open WhatsApp directly.
        </p>

        <div className="mt-4 space-y-2">
          <label htmlFor="wa-draft" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
            Draft Inquiry Message
          </label>
          <textarea
            id="wa-draft"
            rows={3}
            value={waMessage}
            onChange={(e) => setWaMessage(e.target.value)}
            className="w-full rounded-xl border border-[#8CCCEB] bg-[#EFF8FD] p-3 text-sm text-[#171717]"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyDraft}
            className="min-h-[44px] rounded-full border border-[#8CCCEB] px-4 py-2 text-xs font-semibold text-[#171717] hover:bg-[#DFF2FC]"
          >
            {copied ? 'Message Copied' : 'Copy Draft Message'}
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`https://wa.me/${BRAND.contactPlaceholders.whatsappNumber}?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#171717] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#EFF8FD]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open WhatsApp</span>
            </a>
            <MagneticButton to="/quote" variant="primary" onClick={closeWhatsAppModal}>
              <span>Proceed to Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </dialog>
    </section>
  );
}

