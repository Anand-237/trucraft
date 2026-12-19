import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { ImageReveal } from '../common/ImageReveal';
import { KineticHeading } from '../common/KineticHeading';
import { MagneticButton } from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxCardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (parallaxCardRef.current && sectionRef.current) {
        gsap.fromTo(
          parallaxCardRef.current,
          { y: 36 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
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
      id="about-section"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EFF8FD] py-14 sm:py-20 lg:py-24"
    >
      <div className="arch-grid-bg-fine pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />

      <div className="relative grid w-full items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 xl:gap-14 xl:px-12 2xl:px-16">
        {/* Editorial Left Photography Column */}
        <div className="relative pb-5 sm:pb-0 lg:col-span-6">
          <div ref={parallaxCardRef} className="relative">
            <ImageReveal
              src={BRAND.aboutImage}
              alt="Corporate and IT floorplate engineered by TRUCRAFT INTERIOR featuring suspended acoustic ceiling baffles, continuous LED lines, and glass suites"
              className="aspect-[4/3] rounded-[28px] border border-[#8CCCEB]/60 shadow-[0_20px_50px_-18px_rgba(23,23,23,0.12)]"
              badge="ARCHITECTURAL EXECUTION"
            />

            {/* Secondary Interior Detail Photograph */}
            <div
              className="tc-float-slow absolute -bottom-4 right-2 w-32 overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_16px_38px_-12px_rgba(23,23,23,0.15)] sm:-bottom-5 sm:right-3 sm:w-44 sm:rounded-2xl sm:border-4 lg:-right-3 xl:w-52"
            >
              <img
                src={BRAND.aboutFloatingImage}
                alt="Walnut-paneled private executive suite with acoustic wall board and indoor greenery"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Editorial Narrative Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717]">
            <span className="h-2 w-2 rounded-full bg-[#A60000]" aria-hidden="true" />
            About TRUCRAFT INTERIOR
          </div>

          <KineticHeading
            as="h2"
            trigger="inView"
            segments={[
              { text: 'Crafting Spaces.' },
              { text: 'Creating Experiences.', underline: true, underlineColor: '#8CCCEB' },
            ]}
            className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#171717] sm:text-4xl lg:text-5xl"
          />

          <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
            {BRAND.name} delivers end-to-end interior solutions spanning spatial design,
            engineering planning, material procurement, site execution, installation, and
            disciplined project handover.
          </p>

          <p className="text-base leading-relaxed text-[#4A5568]">
            Whether orchestrating high-efficiency corporate and IT workplaces, precision
            laboratory environments, or calm bespoke residences, our team unites architectural
            clarity with accountable turnkey engineering.
          </p>

          <ul className="grid gap-3 pt-2 sm:grid-cols-2">
            {[
              'Design & Technical Planning',
              'Transparent Procurement',
              'Coordinated MEP & Execution',
              'Ready-to-Occupy Handover',
            ].map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 rounded-xl border border-[#8CCCEB]/55 bg-white px-4 py-3 text-sm font-medium text-[#171717] shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8CCCEB]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <MagneticButton to="/about" variant="secondary">
              <span>Discover Our Studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

