import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { BrandLogo } from '../common/BrandLogo';
import { KineticHeading } from '../common/KineticHeading';
import { KINETIC_EASE } from '../../utils/kinetic';
import { MagneticButton } from '../common/MagneticButton';
import { TiltCard } from '../common/TiltCard';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    src: BRAND.heroShowcaseImage,
    alt: 'Curved glass executive collaboration hub beneath floating acoustic ceiling clouds and warm terracotta soffit crafted by TRUCRAFT INTERIOR',
    label: 'Executive Collaboration Hub',
  },
  {
    src: BRAND.heroImage,
    alt: 'Glass-enclosed conference room with geometric acoustic wall art and open workplace beyond',
    label: 'Acoustic Boardroom Suite',
  },
  {
    src: '/assets/gallery/dscf0908.jpg',
    alt: 'Daylight-filled corporate interior with vertical timber louvers, suspended drum pendants, and ergonomic workstations',
    label: 'Daylight IT & Office Floor',
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const shouldAnimate = !prefersReduced;
  const [slideIdx, setSlideIdx] = useState(0);
  const [isSlidePaused, setIsSlidePaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || isSlidePaused) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [prefersReduced, isSlidePaused]);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (bgParallaxRef.current && sectionRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const categories = ['IT Campuses', 'Corporate', 'Specialized Laboratories', 'Residential'];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh)] items-center overflow-hidden bg-[#FFFFFF] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Supplied Interior Background Visual with Bright Architectural Light Veil */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={bgParallaxRef} className="h-full w-full will-change-transform">
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={HERO_SLIDES[slideIdx].src}
              src={HERO_SLIDES[slideIdx].src}
              alt=""
              fetchPriority="high"
              initial={prefersReduced ? { opacity: 1 } : { scale: 1.07, opacity: 0 }}
              animate={{ scale: 1.01, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            />
          </AnimatePresence>
        </div>
        {/* Luminous Bright Architectural Wash preserving clear interior depth on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/55 lg:via-white/88 lg:to-[#BFE5FA]/28" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-[#F7FAFC]" />
        <div className="arch-grid-bg absolute inset-0 opacity-70" />
      </div>

      {/* Subtle Floating Atmospheric Blue Accent */}
      <div
        aria-hidden="true"
        className="tc-float-slow pointer-events-none absolute -right-24 top-28 h-80 w-80 rounded-full border border-[#8CCCEB]/40 bg-[#DFF2FC]/45 blur-2xl"
      />

      <div className="relative z-10 grid w-full items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 xl:gap-12 xl:px-12 2xl:px-16">
        {/* Left Editorial Architectural Column */}
        <div className="lg:col-span-7 space-y-5 xl:space-y-6">
          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: KINETIC_EASE }}
            className="flex w-full flex-col gap-3 rounded-2xl border border-[#8CCCEB]/65 bg-white/95 px-4 py-3.5 shadow-[0_10px_28px_-12px_rgba(23,23,23,0.08)] backdrop-blur-md sm:inline-flex sm:w-auto sm:flex-row sm:items-center sm:gap-5 sm:px-5"
          >
            <BrandLogo size="sm" className="self-start sm:self-center" />
            <span className="hidden h-10 w-px shrink-0 bg-[#8CCCEB]/65 sm:inline-block" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.05em] text-[#171717] sm:text-base">
                {BRAND.legalName}
              </p>
              <div className="flex items-center gap-2">
                <span className="hidden h-0.5 w-4 shrink-0 rounded-full bg-[#A60000] sm:inline-block" aria-hidden="true" />
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2D3748] sm:text-[11px] sm:tracking-[0.15em]">
                  SPACES CRAFTED FOR A BETTER TOMORROW.
                </p>
                <span className="hidden h-0.5 w-4 shrink-0 rounded-full bg-[#F5CE22] sm:inline-block" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          {/* Reference-Style Progressive Blur-to-Sharp Kinetic Headline */}
          <KineticHeading
            as="h1"
            trigger="mount"
            animate={shouldAnimate}
            baseDelay={0.08}
            segments={[
              { text: 'Spaces Crafted for a' },
              { text: 'Better Tomorrow.', underline: true, underlineColor: '#BFE5FA' },
            ]}
            className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] 2xl:text-[4.25rem]"
          />

          {/* Description Text Entrance */}
          <motion.p
            initial={
              shouldAnimate
                ? { opacity: 0, y: 14, filter: 'blur(5px)' }
                : false
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.65,
              delay: shouldAnimate ? 1.75 : 0,
              ease: KINETIC_EASE,
            }}
            className="max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg lg:text-xl will-change-[transform,opacity,filter]"
          >
            {BRAND.heroDescription}
          </motion.p>

          {/* Sequential CTA Button Entrance */}
          <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <motion.div
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: shouldAnimate ? 2.05 : 0,
                ease: KINETIC_EASE,
              }}
            >
              <MagneticButton to="/projects" variant="primary" className="w-full justify-center sm:w-auto">
                <span>Explore Our Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: shouldAnimate ? 2.18 : 0,
                ease: KINETIC_EASE,
              }}
            >
              <MagneticButton to="/quote" variant="outline" className="w-full justify-center sm:w-auto">
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#A60000]" aria-hidden="true" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Sequential Category Labels Entrance */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs font-medium text-[#4A5568]">
            {categories.map((sector, idx) => (
              <motion.span
                key={sector}
                initial={
                  shouldAnimate
                    ? { opacity: 0, y: 8, filter: 'blur(3px)' }
                    : false
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.45,
                  delay: shouldAnimate ? 2.38 + idx * 0.1 : 0,
                  ease: KINETIC_EASE,
                }}
                className="inline-flex items-center gap-2"
              >
                <span className="h-2 w-2 rounded-full bg-[#8CCCEB]" aria-hidden="true" />
                {sector}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Right Realistic Interior Photography Showcase */}
        <motion.div
          initial={shouldAnimate ? { opacity: 0, y: 24 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: shouldAnimate ? 0.3 : 0, ease: KINETIC_EASE }}
          onMouseEnter={() => setIsSlidePaused(true)}
          onMouseLeave={() => setIsSlidePaused(false)}
          className="relative pb-4 sm:pb-0 lg:col-span-5"
        >
          <TiltCard
            maxTilt={4}
            className="relative mx-auto w-full max-w-xl xl:max-w-2xl rounded-[28px] border border-[#8CCCEB]/60 bg-white/95 p-3 shadow-[0_22px_54px_-18px_rgba(23,23,23,0.12)] backdrop-blur-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#EFF8FD] sm:max-h-[54vh]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={HERO_SLIDES[slideIdx].src}
                  src={HERO_SLIDES[slideIdx].src}
                  alt={HERO_SLIDES[slideIdx].alt}
                  fetchPriority="high"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover will-change-transform"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171717]/40 via-[#171717]/10 to-transparent" />

              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-full border border-[#8CCCEB]/65 bg-white/92 px-3 py-1.5 shadow-xs backdrop-blur-md">
                <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] sm:inline">
                  {HERO_SLIDES[slideIdx].label}
                </span>
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase slides">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIdx}
                      aria-label={`Show ${slide.label}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === slideIdx
                          ? 'w-5 bg-[#171717]'
                          : 'w-2 bg-[#8CCCEB] hover:bg-[#171717]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Subtle Overlapping Secondary Interior Photograph */}
          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: shouldAnimate ? 0.55 : 0, ease: KINETIC_EASE }}
            className="tc-float-slow absolute -bottom-3 left-2 w-28 overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_16px_38px_-12px_rgba(23,23,23,0.16)] sm:-bottom-4 sm:w-40 sm:rounded-2xl sm:border-4 lg:-left-4 xl:w-48"
          >
            <img
              src={BRAND.heroFloatingImage}
              alt="Warm timber-clad architectural corridor with recessed backlit showcase wall and glass entry doors"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

