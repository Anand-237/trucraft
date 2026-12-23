import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Building2, FlaskConical, Home, Layers } from 'lucide-react';
import { BRAND, WHY_CHOOSE_US } from '../data/siteData';
import { PageTransition } from '../components/common/PageTransition';
import { ImageReveal } from '../components/common/ImageReveal';
import { KineticHeading } from '../components/common/KineticHeading';
import { MagneticButton } from '../components/common/MagneticButton';
import { ContactCTASection } from '../components/home/ContactCTASection';
import { DirectorProfileSection } from '../components/about/DirectorProfileSection';

const SECTORS = [
  {
    title: 'Corporate & IT Workplaces',
    description:
      'Acoustic boardrooms, open collaborative bays, cafeteria hubs, and high-availability IT infrastructure coordination.',
    icon: Building2,
  },
  {
    title: 'Specialized Laboratories',
    description:
      'Disciplined technical interiors integrating cleanable finishes, utility routing, instrumentation layouts, and safety clearances.',
    icon: FlaskConical,
  },
  {
    title: 'Residential Interiors',
    description:
      'Thoughtfully proportioned homes featuring bespoke millwork, balanced daylighting, and refined tactile material palettes.',
    icon: Home,
  },
  {
    title: 'Turnkey Delivery',
    description:
      'Single-contract design, planning, procurement, execution, installation, and ready-to-occupy project handover.',
    icon: Layers,
  },
];

export function AboutPage() {
  const prefersReduced = useReducedMotion();

  return (
    <PageTransition title="About Us | TRUCRAFT INTERIOR">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative grid w-full items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 xl:gap-14 lg:px-8 xl:px-12 2xl:px-16">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              About Us
            </span>
            <KineticHeading
              as="h1"
              trigger="mount"
              baseDelay={0.1}
              segments={[
                { text: 'Crafting Spaces.' },
                { text: 'Creating Experiences.', underline: true, underlineColor: '#8CCCEB' },
              ]}
              className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl xl:text-6xl"
            />
            <p className="max-w-2xl text-base leading-relaxed text-[#4A5568] sm:text-lg">
              {BRAND.legalName} provides end-to-end interior solutions covering design, planning,
              procurement, execution, installation, and project handover across residential,
              corporate, IT, and specialized laboratory environments.
            </p>
            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
              <MagneticButton to="/services" variant="primary" className="w-full justify-center sm:w-auto">
                <span>Explore Our Services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton to="/process" variant="outline" className="w-full justify-center sm:w-auto">
                <span>Our 6-Stage Process</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="mx-auto max-w-xl rounded-[32px] border border-[#8CCCEB]/65 bg-white p-3.5 shadow-[0_20px_50px_-18px_rgba(23,23,23,0.12)] sm:p-4">
              <ImageReveal
                src={BRAND.aboutPageHeroImage}
                alt="Executive conference suite with dark navy fluted acoustic paneling, warm oak feature niche, and ergonomic seating"
                priority
                className="aspect-[4/3] rounded-[22px]"
              />
              <div className="mt-3 rounded-xl bg-[#EFF8FD] px-4 py-3 text-center space-y-1">
                <p className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[0.04em] text-[#171717]">
                  {BRAND.legalName}
                </p>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#2D3748]">
                  SPACES CRAFTED FOR A BETTER TOMORROW.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Visual Story */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="grid w-full items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 xl:px-12 2xl:px-16">
          <div className="lg:col-span-6">
            <ImageReveal
              src={BRAND.loungeImage}
              alt="Glass-enclosed executive boardroom with geometric acoustic wall art, square LED ceiling frames, and adjacent open workspace"
              className="aspect-[4/3] rounded-[28px] border border-[#8CCCEB]/60 shadow-md"
              badge="DETAIL & MATERIALITY"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Architectural Vision Meets Engineering Discipline"
              className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl"
            />
            <p className="text-base leading-relaxed text-[#4A5568]">
              Too often, interior projects break down between the drawing board and the job site.
              TRUCRAFT INTERIOR closes that gap by uniting design conceptualization, technical
              coordination, vetted material procurement, and dedicated site execution within one
              cohesive practice.
            </p>
            <p className="text-base leading-relaxed text-[#4A5568]">
              Every ceiling grid, HVAC duct line, custom millwork joint, and lighting luminaire is
              planned before mobilization—ensuring workspaces perform seamlessly and residences feel
              effortlessly refined from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Director's Profile */}
      <DirectorProfileSection />

      {/* Environments We Serve */}
      <section className="bg-[#EFF8FD] py-14 sm:py-20 lg:py-24">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2D3748]">
              Sectors Served
            </span>
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Specialized Focus Across Four Environments"
              className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl"
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="rounded-[24px] border border-[#8CCCEB]/60 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DFF2FC] text-[#171717]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#171717]">{sector.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                    {sector.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment Pillars */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <KineticHeading
            as="h2"
            trigger="inView"
            text="Our Execution Principles"
            className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.id}
                className="rounded-[22px] border border-[#8CCCEB]/60 bg-[#EFF8FD] p-6"
              >
                <h3 className="text-lg font-bold text-[#171717]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTASection />
    </PageTransition>
  );
}

