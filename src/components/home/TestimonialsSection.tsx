import { motion, useReducedMotion } from 'framer-motion';
import { MessageSquareQuote } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../../data/siteData';
import { KineticHeading } from '../common/KineticHeading';

export function TestimonialsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-white py-14 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#A60000]" aria-hidden="true" />
              Client Perspectives
            </span>
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Voices of Partnership"
              className="text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl"
            />
          </div>
          <span className="inline-flex items-center rounded-full border border-[#8CCCEB] bg-[#EFF8FD] px-4 py-1.5 font-mono text-[11px] font-medium text-[#171717]">
            Placeholder Cards &bull; Ready for Verified Client Reviews
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-[24px] border border-dashed border-[#8CCCEB] bg-[#EFF8FD] p-6 sm:p-7 ${
                idx === TESTIMONIAL_PLACEHOLDERS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFF2FC] text-[#171717]">
                    <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A60000] border border-[#A60000]/20">
                    Placeholder
                  </span>
                </div>

                <blockquote className="text-sm leading-relaxed text-[#171717]/85 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#8CCCEB]/55 pt-4">
                <p className="text-sm font-bold text-[#171717]">{item.author}</p>
                <p className="text-xs text-[#4A5568]">{item.role}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#4A5568]">
                  {item.notice}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

