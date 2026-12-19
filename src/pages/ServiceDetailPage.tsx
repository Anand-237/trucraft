import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { PageTransition } from '../components/common/PageTransition';
import { ImageReveal } from '../components/common/ImageReveal';
import { KineticHeading } from '../components/common/KineticHeading';
import { MagneticButton } from '../components/common/MagneticButton';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <PageTransition title={`${service.title} | TRUCRAFT INTERIOR`}>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#171717] hover:text-[#A60000]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-3.5 py-1 font-mono text-xs font-bold text-[#171717]">
                  SERVICE {service.index}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#A60000]">
                  {service.subtitle}
                </span>
              </div>

              <KineticHeading
                as="h1"
                trigger="mount"
                baseDelay={0.1}
                text={service.title}
                className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl"
              />

              <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {service.environments.map((env) => (
                  <span
                    key={env}
                    className="rounded-full border border-[#8CCCEB]/75 bg-white px-4 py-1.5 text-xs font-medium text-[#171717]"
                  >
                    {env}
                  </span>
                ))}
              </div>

              <div className="flex flex-col items-stretch gap-3 pt-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <MagneticButton to="/quote" variant="primary" className="w-full justify-center sm:w-auto">
                  <span>Request a Quote for This Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton to="/projects" variant="outline" className="w-full justify-center sm:w-auto">
                  <span>View Sample Showcase</span>
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImageReveal
                src={service.image}
                alt={service.imageAlt}
                priority
                className="aspect-[4/3] rounded-[28px] border border-[#8CCCEB]/60 shadow-lg"
                badge={service.shortTitle.toUpperCase()}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights & Phase Deliverables */}
      <section className="bg-white py-16 sm:py-24">
        <div className="grid w-full gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 xl:px-12 2xl:px-16">
          <div className="lg:col-span-5 space-y-5">
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Scope Highlights"
              className="text-2xl font-bold text-[#171717] sm:text-3xl"
            />
            <ul className="space-y-3">
              {service.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-[#8CCCEB]/55 bg-[#EFF8FD] p-4 text-sm text-[#171717]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8CCCEB]" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Structured Execution Deliverables"
              className="text-2xl font-bold text-[#171717] sm:text-3xl"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((del, idx) => (
                <div
                  key={del.phase}
                  className="rounded-[22px] border border-[#8CCCEB]/55 bg-[#EFF8FD] p-6"
                >
                  <span className="font-mono text-xs font-bold text-[#A60000]">
                    PHASE 0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#171717]">{del.phase}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">{del.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#EFF8FD] py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <KineticHeading
            as="h2"
            trigger="inView"
            text="Explore Other Services"
            className="text-2xl font-bold text-[#171717]"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/services/${other.slug}`}
                className="group rounded-2xl border border-[#8CCCEB]/60 bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#8CCCEB] hover:shadow-md"
              >
                <span className="font-mono text-xs text-[#4A5568]">{other.index}</span>
                <h3 className="mt-2 text-base font-bold text-[#171717] group-hover:underline group-hover:decoration-[#8CCCEB] group-hover:decoration-2 group-hover:underline-offset-4">
                  {other.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#171717]">
                  View Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTASection />
    </PageTransition>
  );
}

