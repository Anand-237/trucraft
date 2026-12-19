import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/siteData';
import { PageTransition } from '../components/common/PageTransition';
import { KineticHeading } from '../components/common/KineticHeading';
import { TiltCard } from '../components/common/TiltCard';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function ProjectsPage() {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const prefersReduced = useReducedMotion();

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <PageTransition title="Projects & Portfolio | TRUCRAFT INTERIOR">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] to-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-18">
        <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#DFF2FC] border border-[#8CCCEB]/65 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
            Portfolio Showcase
          </span>
          <KineticHeading
            as="h1"
            trigger="mount"
            baseDelay={0.1}
            segments={[
              { text: 'Architectural & Interior' },
              { text: 'Sample Gallery.', underline: true, underlineColor: '#8CCCEB' },
            ]}
            className="mt-5 max-w-4xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-5xl xl:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A5568]">
            Explore interior visuals provided by TRUCRAFT INTERIOR alongside clearly marked
            sample project templates structured by environment type.
          </p>

          <div className="mt-6 inline-flex items-start gap-2.5 rounded-2xl border border-[#8CCCEB]/65 bg-white px-4 py-3 text-xs text-[#4A5568] shadow-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A60000]" aria-hidden="true" />
            <span>
              Notice: Every card below is clearly identified as a Sample Showcase until real client
              project briefs, locations, and verified completion dates are supplied.
            </span>
          </div>

          {/* Accessible Filter Controls */}
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-[#BFE5FA] text-[#171717] border border-[#8CCCEB]'
                      : 'border border-[#8CCCEB]/60 bg-white text-[#171717] hover:bg-[#DFF2FC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-20">
        <div className="grid w-full gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <TiltCard
                maxTilt={5}
                className="group h-full overflow-hidden rounded-[26px] border border-[#8CCCEB]/60 bg-[#EFF8FD] p-4 shadow-xs transition-shadow hover:shadow-lg"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="flex h-full flex-col justify-between rounded-[20px] bg-white overflow-hidden"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#EFF8FD]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#171717]">
                          {project.category}
                        </span>
                        <span className="rounded-full bg-[#F5CE22] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#171717]">
                          Sample Showcase
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-2.5">
                      <p className="font-mono text-[11px] text-[#4A5568]">
                        {project.locationPlaceholder}
                      </p>
                      <KineticHeading
                        as="h2"
                        trigger="inView"
                        text={project.title}
                        className="text-2xl font-bold text-[#171717] group-hover:underline group-hover:decoration-[#8CCCEB] group-hover:decoration-2 group-hover:underline-offset-4"
                      />
                      <p className="text-sm leading-relaxed text-[#4A5568]">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#8CCCEB]/45 px-6 py-4 text-sm font-semibold text-[#171717]">
                    <span>Inspect Sample Brief</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      <ContactCTASection />
    </PageTransition>
  );
}

