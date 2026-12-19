import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  Compass,
  Eye,
  ShieldCheck,
  TrendingDown,
  Wrench,
} from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '../../data/siteData';
import { KineticHeading } from '../common/KineticHeading';

const ICON_MAP: Record<WhyChooseUsItem['iconKey'], React.ComponentType<{ className?: string }>> = {
  responsibility: ShieldCheck,
  design: Compass,
  workmanship: Wrench,
  transparency: Eye,
  cost: TrendingDown,
  delivery: Clock,
};

export function WhyChooseUsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-white py-14 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Architectural Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#8CCCEB]" aria-hidden="true" />
              Why TRUCRAFT INTERIOR
            </span>
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Engineered Accountability at Every Stage"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#171717] sm:text-4xl"
            />
            <p className="text-base leading-relaxed text-[#4A5568]">
              From initial spatial discovery through procurement, site engineering, and final
              handover, our execution model is structured around clarity, precision, and reliable
              outcomes.
            </p>
            <div className="rounded-2xl border border-[#8CCCEB] bg-[#EFF8FD] p-5">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-[#A60000]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Zero Multi-Vendor Friction
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5568]">
                Single-point coordination across civil works, MEP systems, bespoke joinery, and
                specialized technical installations.
              </p>
            </div>
          </div>

          {/* Right 6 Pillars Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = ICON_MAP[item.iconKey];
              return (
                <motion.article
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative overflow-hidden rounded-[22px] border border-[#8CCCEB]/55 bg-[#EFF8FD] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8CCCEB] hover:bg-white hover:shadow-[0_18px_42px_-16px_rgba(23,23,23,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <motion.div
                      whileHover={prefersReduced ? undefined : { rotate: 6, scale: 1.06 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DFF2FC] text-[#171717] ring-1 ring-[#8CCCEB]/60 transition-colors duration-300 group-hover:bg-[#BFE5FA]"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                    <span className="font-mono text-xs font-medium text-[#4A5568]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                    {item.description}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-5 block h-0.5 w-8 rounded-full bg-[#BFE5FA] transition-all duration-300 group-hover:w-16 group-hover:bg-[#8CCCEB]"
                  />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

