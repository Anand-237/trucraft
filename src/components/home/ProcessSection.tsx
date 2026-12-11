import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/siteData';
import { KineticHeading } from '../common/KineticHeading';
import { MagneticButton } from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (lineRef.current && sectionRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EFF8FD] py-14 sm:py-20 lg:py-24"
    >
      <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#F5CE22]" aria-hidden="true" />
              Our Process
            </span>
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Six-Stage Architectural Lifecycle"
              className="text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl lg:text-5xl"
            />
            <p className="text-base text-[#4A5568]">
              Every TRUCRAFT INTERIOR project follows a transparent six-phase execution cadence
              engineered for schedule certainty and build precision.
            </p>
          </div>

          <MagneticButton to="/process" variant="outline">
            <span>Explore Full Process</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Timeline Track */}
        <div className="relative mt-14">
          {/* Background vertical line (desktop center, mobile left) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[18px] top-0 w-0.5 bg-[#DFF2FC] sm:left-5 lg:left-1/2 lg:-translate-x-1/2"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#8CCCEB] via-[#A60000] to-[#F5CE22]"
            />
          </div>

          <ol className="space-y-8 lg:space-y-12">
            {PROCESS_STEPS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.li
                  key={item.step}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid items-center gap-6 pl-12 sm:pl-14 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  {/* Step Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-6 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8CCCEB] bg-[#EFF8FD] font-mono text-xs font-bold text-[#171717] shadow-xs sm:h-10 sm:w-10 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    {item.step}
                  </div>

                  {/* Card Container */}
                  <div className={isLeft ? 'lg:pr-8' : 'lg:col-start-2 lg:pl-8'}>
                    <div className="rounded-[24px] border border-[#8CCCEB]/60 bg-white p-5 shadow-[0_14px_34px_-16px_rgba(23,23,23,0.09)] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#DFF2FC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                          Stage {item.step}
                        </span>
                        <span className="text-xs font-medium text-[#A60000]">
                          {item.subtitle}
                        </span>
                      </div>

                      <KineticHeading
                        as="h3"
                        trigger="inView"
                        text={item.title}
                        className="mt-4 text-xl font-bold text-[#171717] sm:text-2xl"
                      />
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#8CCCEB]/45 pt-4">
                        {item.deliverables.map((del) => (
                          <li
                            key={del}
                            className="flex items-center gap-2 text-xs font-medium text-[#171717]/85"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#8CCCEB]" aria-hidden="true" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

