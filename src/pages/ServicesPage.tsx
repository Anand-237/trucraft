import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { PageTransition } from '../components/common/PageTransition';
import { KineticHeading } from '../components/common/KineticHeading';
import { TiltCard } from '../components/common/TiltCard';
import { MagneticButton } from '../components/common/MagneticButton';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function ServicesPage() {
  const prefersReduced = useReducedMotion();

  return (
    <PageTransition title="Services | TRUCRAFT INTERIOR">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
            Our Services
          </span>
          <KineticHeading
            as="h1"
            trigger="mount"
            baseDelay={0.1}
            segments={[
              { text: 'Integrated Interior Design, Engineering &' },
              { text: 'Turnkey Execution.', underline: true, underlineColor: '#8CCCEB' },
            ]}
            className="mt-5 max-w-4xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl xl:text-6xl"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4A5568] sm:text-lg">
            Five specialized practice pillars engineered to deliver seamless IT campuses,
            corporate, specialized laboratory, and residential environments on schedule.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-20">
        <div className="w-full space-y-10 px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
            >
              <TiltCard
                maxTilt={3}
                className="rounded-[28px] border border-[#8CCCEB]/60 bg-[#EFF8FD] p-5 sm:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-white shadow-xs">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono text-xs font-bold text-[#171717] border border-[#8CCCEB]/60 shadow-xs">
                        {service.index}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A60000]">
                      {service.subtitle}
                    </p>
                    <KineticHeading
                      as="h2"
                      trigger="inView"
                      text={service.title}
                      className="text-2xl font-bold text-[#171717] sm:text-3xl"
                    />
                    <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
                      {service.description}
                    </p>

                    <ul className="grid gap-2 pt-2 sm:grid-cols-2">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#171717] sm:text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8CCCEB]" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-4 pt-3">
                      <MagneticButton to={`/services/${service.slug}`} variant="primary">
                        <span>View Service Details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </MagneticButton>
                      <Link
                        to="/quote"
                        className="text-sm font-semibold text-[#171717] underline decoration-[#8CCCEB] decoration-2 underline-offset-4 hover:text-[#171717]"
                      >
                        Request Scope Estimate
                      </Link>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </section>

      <ContactCTASection />
    </PageTransition>
  );
}

