import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Columns2, Info } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { PageTransition } from '../components/common/PageTransition';
import { ImageReveal } from '../components/common/ImageReveal';
import { KineticHeading } from '../components/common/KineticHeading';
import { MagneticButton } from '../components/common/MagneticButton';
import { ProjectWalkthroughModal } from '../components/common/ProjectWalkthroughModal';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];
  const related = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <PageTransition title={`${project.title} (Sample) | TRUCRAFT INTERIOR`}>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#171717] hover:text-[#A60000]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1 font-mono text-xs font-semibold text-[#171717]">
                {project.category}
              </span>
              <span className="rounded-full bg-[#F5CE22] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#171717]">
                Sample Showcase
              </span>
            </div>

            <KineticHeading
              as="h1"
              trigger="mount"
              baseDelay={0.1}
              text={project.title}
              className="max-w-4xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl"
            />

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-start gap-2.5 rounded-2xl border border-[#8CCCEB]/65 bg-white px-4 py-3 text-xs text-[#4A5568]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A60000]" aria-hidden="true" />
                <span>{project.sampleNotice}</span>
              </div>
              <MagneticButton onClick={() => setWalkthroughOpen(true)} variant="secondary">
                <Columns2 className="h-4 w-4" aria-hidden="true" />
                <span>Blueprint &amp; Walkthrough View</span>
              </MagneticButton>
            </div>
          </div>

          <div className="mt-10">
            <ImageReveal
              src={project.image}
              alt={project.imageAlt}
              priority
              className="aspect-[16/9] max-h-[560px] w-full rounded-[32px] border border-[#8CCCEB]/60 shadow-lg"
              badge="SAMPLE SHOWCASE"
            />
          </div>
        </div>
      </section>

      <ProjectWalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        initialProjectId={project.id}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="grid w-full gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 xl:px-12 2xl:px-16">
          <div className="lg:col-span-7 space-y-6">
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Spatial & Architectural Approach"
              className="text-2xl font-bold text-[#171717] sm:text-3xl"
            />
            <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
              {project.designNarrative}
            </p>

            <div className="pt-2">
              <h3 className="text-xl font-bold text-[#171717]">
                Execution Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {project.executionHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#8CCCEB]/55 bg-[#EFF8FD] p-4 text-sm text-[#171717]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8CCCEB]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[26px] border border-[#8CCCEB]/60 bg-[#EFF8FD] p-5 sm:p-7 space-y-5">
              <KineticHeading
                as="h2"
                trigger="inView"
                text="Project Specification Matrix"
                className="text-xl font-bold text-[#171717]"
              />
              <dl className="divide-y divide-[#8CCCEB]/45">
                {project.specifications.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#4A5568]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#171717]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2">
                <MagneticButton to="/quote" variant="primary" className="w-full justify-center">
                  <span>Plan a Similar Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EFF8FD] py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <KineticHeading
            as="h2"
            trigger="inView"
            text="More Sample Showcases"
            className="text-2xl font-bold text-[#171717]"
          />
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="group overflow-hidden rounded-[24px] border border-[#8CCCEB]/60 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EFF8FD]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-[11px] font-semibold uppercase text-[#4A5568]">
                    {item.category} &bull; Sample
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#171717] group-hover:underline group-hover:decoration-[#8CCCEB] group-hover:decoration-2 group-hover:underline-offset-4">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTASection />
    </PageTransition>
  );
}

