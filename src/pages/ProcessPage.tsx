import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { PageTransition } from '../components/common/PageTransition';
import { KineticHeading } from '../components/common/KineticHeading';
import { ProcessSection } from '../components/home/ProcessSection';
import { MagneticButton } from '../components/common/MagneticButton';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function ProcessPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStep = PROCESS_STEPS[selectedIdx];

  return (
    <PageTransition title="Our Process | TRUCRAFT INTERIOR">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
            Our Methodology
          </span>
          <KineticHeading
            as="h1"
            trigger="mount"
            baseDelay={0.1}
            segments={[
              { text: 'From First Conversation to' },
              { text: 'Precision Handover.', underline: true, underlineColor: '#8CCCEB' },
            ]}
            className="mt-5 max-w-4xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl xl:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A5568] sm:text-lg">
            A disciplined six-stage delivery framework engineered to keep design quality,
            procurement transparency, budget control, and handover timelines aligned.
          </p>

          {/* Interactive Stage Switcher */}
          <div className="mt-8 rounded-[24px] border border-[#8CCCEB]/60 bg-white p-4 shadow-sm sm:mt-10 sm:rounded-[28px] sm:p-8">
            <div
              role="tablist"
              aria-label="Project lifecycle stages"
              className="flex flex-wrap gap-2 border-b border-[#8CCCEB]/45 pb-5"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={step.step}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#BFE5FA] text-[#171717] border border-[#8CCCEB]'
                        : 'bg-[#EFF8FD] text-[#171717] hover:bg-[#DFF2FC]'
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-80">{step.step}</span>
                    {step.title}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeStep.step}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              role="tabpanel"
              className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#A60000]">
                  Stage {activeStep.step} &bull; {activeStep.subtitle}
                </span>
                <KineticHeading
                  as="h2"
                  trigger="mount"
                  baseDelay={0.04}
                  text={activeStep.title}
                  className="text-2xl font-bold text-[#171717] sm:text-3xl"
                />
                <p className="text-base leading-relaxed text-[#4A5568]">
                  {activeStep.description}
                </p>
                <div className="pt-2">
                  <MagneticButton to="/quote" variant="primary">
                    <span>Start Stage 01 Consultation</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#8CCCEB]/55 bg-[#EFF8FD] p-4 sm:p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Key Stage Deliverables
                </h3>
                <ul className="mt-4 space-y-3">
                  {activeStep.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm text-[#171717]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8CCCEB]" aria-hidden="true" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <ContactCTASection />
    </PageTransition>
  );
}

