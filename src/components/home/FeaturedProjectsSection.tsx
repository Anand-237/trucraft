import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/siteData';
import { KineticHeading } from '../common/KineticHeading';
import { TiltCard } from '../common/TiltCard';
import { MagneticButton } from '../common/MagneticButton';

export function FeaturedProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [isPaused, setIsPaused] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  const renderProjectCard = (project: ProjectItem, isDuplicate = false) => (
    <div
      key={`${project.id}-${isDuplicate ? 'clone' : 'primary'}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="flex w-[82vw] shrink-0 sm:w-[420px] lg:w-[460px] xl:w-[500px]"
    >
      <TiltCard
        maxTilt={5}
        className="group flex w-full flex-col overflow-hidden rounded-[26px] border border-[#8CCCEB]/60 bg-white shadow-[0_18px_42px_-16px_rgba(23,23,23,0.1)]"
      >
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="flex h-full flex-col"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFF8FD]">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/35 via-transparent to-transparent" />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717] shadow-xs">
                {project.category}
              </span>
              <span className="rounded-full bg-[#F5CE22]/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#171717] shadow-xs">
                Sample Showcase
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between space-y-3 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <KineticHeading
                  as="h3"
                  animate={false}
                  text={project.title}
                  className="text-xl font-bold text-[#171717] transition-colors group-hover:underline group-hover:decoration-[#8CCCEB] group-hover:decoration-2 group-hover:underline-offset-4"
                />
                <p className="mt-1 font-mono text-[11px] text-[#4A5568]">
                  {project.locationPlaceholder}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFF2FC] text-[#171717] transition-colors group-hover:bg-[#BFE5FA]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#4A5568]">
              {project.summary}
            </p>
          </div>
        </Link>
      </TiltCard>
    </div>
  );

  return (
    <section className="relative overflow-hidden bg-[#EFF8FD] py-14 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Header & Category Filter Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#A60000]" aria-hidden="true" />
              Featured Portfolio Showcase
            </span>
            <KineticHeading
              as="h2"
              trigger="inView"
              text="Environments Built with Precision"
              className="text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl lg:text-5xl"
            />
            <p className="inline-flex items-start gap-2 rounded-xl border border-[#8CCCEB]/65 bg-white/95 px-3.5 py-2 text-xs text-[#4A5568]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#171717]" aria-hidden="true" />
              <span>
                Displaying supplied interior visuals with clearly marked sample entries until full client project records are provided.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setIsPaused(false);
                  }}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                    active
                      ? 'bg-[#BFE5FA] text-[#171717] border border-[#8CCCEB]'
                      : 'border border-[#8CCCEB]/60 bg-white text-[#171717] hover:bg-[#DFF2FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Continuous Left-to-Right Moving Gallery (pauses on card hover) */}
      {filtered.length > 1 ? (
        <div className="mt-10 overflow-hidden pb-6 motion-reduce:overflow-x-auto">
          <div
            key={activeCategory}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            className="tc-marquee-ltr flex w-max"
          >
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1 ? true : undefined}
                className="flex shrink-0 items-stretch gap-6 pr-6"
              >
                {filtered.map((project) => renderProjectCard(project, copyIdx === 1))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10 flex justify-center px-4 pb-6 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          {filtered.map((project) => renderProjectCard(project))}
        </div>
      )}

      <div className="mt-6 flex w-full justify-end px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <MagneticButton to="/projects" variant="primary">
          <span>View Full Portfolio</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </div>
    </section>
  );
}

