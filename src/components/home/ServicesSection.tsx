import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/siteData';
import { KineticHeading } from '../common/KineticHeading';
import { TiltCard } from '../common/TiltCard';
import { MagneticButton } from '../common/MagneticButton';

export function ServicesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-white py-14 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#F5CE22]" aria-hidden="true" />
              Core Capabilities
            </span>
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Complete Interior Solutions Across Every Environment"
              className="text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl lg:text-5xl"
            />
          </div>

          <MagneticButton to="/services" variant="outline">
            <span>All Services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Five Uniformly Aligned 3D Perspective Tilt Cards */}
        <div className="mt-12 flex flex-wrap items-stretch justify-center gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <TiltCard
                maxTilt={6}
                className="group flex w-full flex-col rounded-[24px] border border-[#8CCCEB]/55 bg-[#EFF8FD] p-3 sm:p-4 transition-shadow duration-300 hover:shadow-[0_22px_48px_-16px_rgba(23,23,23,0.1)]"
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="flex h-full flex-1 flex-col justify-between gap-5 rounded-[18px] bg-white p-4 sm:p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-widest text-[#4A5568]">
                        {service.index} / 05
                      </span>
                      <span
                        className="h-2.5 w-8 rounded-full transition-all duration-300 group-hover:w-12"
                        style={{ backgroundColor: service.accentColor }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EFF8FD]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/25 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-70" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] border border-[#8CCCEB]/60 backdrop-blur-sm">
                        {service.shortTitle}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      <KineticHeading
                        as="h3"
                        trigger="inView"
                        text={service.title}
                        className="text-xl font-bold tracking-tight text-[#171717] transition-colors duration-200 group-hover:underline group-hover:decoration-[#8CCCEB] group-hover:decoration-2 group-hover:underline-offset-4 sm:text-2xl"
                      />
                      <p className="text-sm leading-relaxed text-[#4A5568]">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#8CCCEB]/45 pt-4 text-sm font-semibold text-[#171717]">
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      View Details
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DFF2FC] text-[#171717] transition-colors duration-300 group-hover:bg-[#BFE5FA]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

