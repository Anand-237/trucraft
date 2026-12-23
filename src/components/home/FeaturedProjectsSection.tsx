import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Columns2, Info } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/siteData';
import { KineticHeading } from '../common/KineticHeading';
import { TiltCard } from '../common/TiltCard';
import { MagneticButton } from '../common/MagneticButton';
import { ProjectWalkthroughModal } from '../common/ProjectWalkthroughModal';

const MARQUEE_SPEED_PX_PER_SEC = 55;
const MANUAL_SCROLL_RESUME_DELAY_MS = 450;

export function FeaturedProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstTrackRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isTouchingRef = useRef(false);
  const hasDraggedRef = useRef(false);

  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const virtualScrollRef = useRef(0);
  const lastSetScrollLeftRef = useRef(0);
  const lastManualScrollAtRef = useRef(0);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  const hasMarquee = filtered.length > 1;

  const getHalfWidth = () => {
    const firstTrack = firstTrackRef.current;
    if (firstTrack && firstTrack.offsetWidth > 0) {
      return firstTrack.offsetWidth;
    }
    const el = scrollerRef.current;
    return el ? el.scrollWidth / 2 : 0;
  };

  const wrapScrollPosition = (pos: number, halfWidth: number) => {
    if (halfWidth <= 0) return pos;
    let next = pos % halfWidth;
    if (next <= 0) next += halfWidth;
    return next;
  };

  const setProgrammaticScroll = (el: HTMLDivElement, nextLeft: number) => {
    el.scrollLeft = nextLeft;
    lastSetScrollLeftRef.current = el.scrollLeft;
  };

  useEffect(() => {
    if (!hasMarquee) return;
    const el = scrollerRef.current;
    if (!el) return;

    const initScroll = () => {
      const halfWidth = getHalfWidth();
      if (halfWidth > 0) {
        virtualScrollRef.current = halfWidth;
        setProgrammaticScroll(el, halfWidth);
      }
    };

    initScroll();
    window.addEventListener('resize', initScroll);

    if (prefersReduced) {
      return () => window.removeEventListener('resize', initScroll);
    }

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const recentlyManualScrolled =
        now - lastManualScrollAtRef.current < MANUAL_SCROLL_RESUME_DELAY_MS;

      if (
        !isHoveredRef.current &&
        !isDraggingRef.current &&
        !isTouchingRef.current &&
        !recentlyManualScrolled
      ) {
        const halfWidth = getHalfWidth();
        if (halfWidth > 0) {
          // Decrementing scrollLeft moves cards visually from left to right
          virtualScrollRef.current = wrapScrollPosition(
            virtualScrollRef.current - MARQUEE_SPEED_PX_PER_SEC * dt,
            halfWidth
          );
          setProgrammaticScroll(el, virtualScrollRef.current);
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', initScroll);
    };
  }, [activeCategory, hasMarquee, prefersReduced]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    e.preventDefault();
    const dx = e.pageX - startXRef.current;
    if (Math.abs(dx) > 8) {
      hasDraggedRef.current = true;
    }
    const halfWidth = getHalfWidth();
    const nextLeft = wrapScrollPosition(startScrollLeftRef.current - dx * 1.25, halfWidth);
    virtualScrollRef.current = nextLeft;
    lastManualScrollAtRef.current = performance.now();
    setProgrammaticScroll(el, nextLeft);
  };

  const stopDragging = () => {
    if (isDraggingRef.current && scrollerRef.current) {
      virtualScrollRef.current = scrollerRef.current.scrollLeft;
    }
    isDraggingRef.current = false;
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    if (Math.abs(el.scrollLeft - lastSetScrollLeftRef.current) <= 2) return;

    const halfWidth = getHalfWidth();
    if (halfWidth <= 0) return;

    lastManualScrollAtRef.current = performance.now();
    if (el.scrollLeft <= 2) {
      const wrapped = el.scrollLeft + halfWidth;
      virtualScrollRef.current = wrapped;
      setProgrammaticScroll(el, wrapped);
    } else if (el.scrollLeft >= halfWidth + 4) {
      const wrapped = el.scrollLeft - halfWidth;
      virtualScrollRef.current = wrapped;
      setProgrammaticScroll(el, wrapped);
    } else {
      virtualScrollRef.current = el.scrollLeft;
      lastSetScrollLeftRef.current = el.scrollLeft;
    }
  };

  const handleTouchStart = () => {
    isTouchingRef.current = true;
    if (scrollerRef.current) {
      virtualScrollRef.current = scrollerRef.current.scrollLeft;
    }
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
    if (scrollerRef.current) {
      virtualScrollRef.current = scrollerRef.current.scrollLeft;
    }
    lastManualScrollAtRef.current = performance.now();
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasDraggedRef.current = false;
    }
  };

  const renderProjectCard = (project: ProjectItem, isDuplicate = false) => (
    <div
      key={`${project.id}-${isDuplicate ? 'clone' : 'primary'}`}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onFocus={() => {
        isHoveredRef.current = true;
      }}
      onBlur={() => {
        isHoveredRef.current = false;
      }}
      className="flex w-[82vw] shrink-0 sm:w-[420px] lg:w-[460px] xl:w-[500px]"
    >
      <TiltCard
        maxTilt={5}
        className="group flex w-full flex-col overflow-hidden rounded-[26px] border border-[#8CCCEB]/60 bg-white shadow-[0_18px_42px_-16px_rgba(23,23,23,0.1)]"
      >
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          draggable={false}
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
                    isHoveredRef.current = false;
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

      {/* Continuous Left-to-Right Moving + Swipeable/Draggable Gallery (pauses on card hover) */}
      {hasMarquee ? (
        <div
          ref={scrollerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onScroll={handleScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onClickCapture={handleClickCapture}
          className="no-scrollbar mt-10 flex cursor-grab touch-pan-x select-none overflow-x-auto pb-6 active:cursor-grabbing"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              ref={copyIdx === 0 ? firstTrackRef : undefined}
              aria-hidden={copyIdx === 1 ? true : undefined}
              className="flex shrink-0 items-stretch gap-6 pr-6"
            >
              {filtered.map((project) => renderProjectCard(project, copyIdx === 1))}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 flex justify-center px-4 pb-6 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          {filtered.map((project) => renderProjectCard(project))}
        </div>
      )}

      <div className="mt-6 flex w-full flex-col items-stretch justify-end gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <MagneticButton
          onClick={() => setWalkthroughOpen(true)}
          variant="outline"
          className="w-full justify-center sm:w-auto"
        >
          <Columns2 className="h-4 w-4" aria-hidden="true" />
          <span>Blueprint &amp; Walkthrough Reel</span>
        </MagneticButton>
        <MagneticButton to="/projects" variant="primary" className="w-full justify-center sm:w-auto">
          <span>View Full Portfolio</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </div>

      <ProjectWalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        initialProjectId={filtered[0]?.id}
      />
    </section>
  );
}

