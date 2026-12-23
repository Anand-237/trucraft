import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Columns2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/siteData';

interface ProjectWalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  initialProjectId?: string;
}

export function ProjectWalkthroughModal({
  open,
  onClose,
  initialProjectId,
}: ProjectWalkthroughModalProps) {
  if (!open) return null;
  return (
    <ProjectWalkthroughModalContent
      key={initialProjectId ?? 'default'}
      onClose={onClose}
      initialProjectId={initialProjectId}
    />
  );
}

function ProjectWalkthroughModalContent({
  onClose,
  initialProjectId,
}: {
  onClose: () => void;
  initialProjectId?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(() => {
    if (!initialProjectId) return 0;
    const idx = PROJECTS.findIndex((p) => p.id === initialProjectId);
    return idx >= 0 ? idx : 0;
  });
  const [splitPercent, setSplitPercent] = useState(52);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev + 1) % PROJECTS.length);
      if (e.key === 'ArrowLeft')
        setActiveIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PROJECTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const project: ProjectItem = PROJECTS[activeIdx] ?? PROJECTS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(8, Math.min(92, Math.round(pct))));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="walkthrough-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171717]/65 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[26px] border border-[#8CCCEB] bg-white shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8CCCEB]/45 bg-[#EFF8FD] px-5 py-4 sm:px-7">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A60000]">
              Interactive Walkthrough &amp; Blueprint Comparison
            </span>
            <h2 id="walkthrough-modal-title" className="text-lg font-bold text-[#171717] sm:text-xl">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#8CCCEB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171717] hover:bg-[#DFF2FC]"
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Reel</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play Reel</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close architectural walkthrough"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8CCCEB] bg-white text-[#171717] hover:bg-[#DFF2FC]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
          <div
            onPointerDown={handlePointerMove}
            onPointerMove={handlePointerMove}
            className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-[#8CCCEB]/70 bg-[#EFF8FD]"
          >
            {/* Completed Execution Layer (Full Right) */}
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
              draggable={false}
            />

            {/* Architectural Blueprint / MEP Grid Overlay Layer (Clipped to Left) */}
            <div
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={project.image}
                alt=""
                className="h-full w-full object-cover grayscale contrast-125 brightness-110"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[#0F4C81]/45 mix-blend-multiply" />
              <div
                className="absolute inset-0 opacity-65"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#171717]/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                MEP &amp; Spatial Blueprint Overlay
              </span>
            </div>

            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] shadow-xs">
              Completed Execution
            </span>

            {/* Draggable Split Handle */}
            <div
              style={{ left: `${splitPercent}%` }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
            >
              <div className="h-full w-0.5 bg-white shadow-[0_0_8px_rgba(23,23,23,0.4)]" />
              <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#8CCCEB] bg-white text-[#171717] shadow-md">
                <Columns2 className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Accessible Range Slider + Room Controls */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 sm:w-72">
              <label
                htmlFor="blueprint-split-range"
                className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4A5568] whitespace-nowrap"
              >
                Split View
              </label>
              <input
                id="blueprint-split-range"
                type="range"
                min={8}
                max={92}
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[#171717]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  aria-label="Previous project space"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8CCCEB] bg-white text-[#171717] hover:bg-[#DFF2FC]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs font-semibold text-[#171717]">
                  0{activeIdx + 1} / 0{PROJECTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % PROJECTS.length)}
                  aria-label="Next project space"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8CCCEB] bg-white text-[#171717] hover:bg-[#DFF2FC]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <Link
                to={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#8CCCEB] bg-[#BFE5FA] px-4 py-2 text-xs font-semibold text-[#171717] hover:bg-[#8CCCEB]"
              >
                <span>Open Project Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Thumbnail Strip & Summary */}
          <div className="grid gap-4 border-t border-[#8CCCEB]/45 pt-4 md:grid-cols-12 md:items-center">
            <p className="text-xs leading-relaxed text-[#4A5568] md:col-span-6 sm:text-sm">
              {project.summary}
            </p>
            <div className="grid grid-cols-4 gap-2 md:col-span-6">
              {PROJECTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className={`overflow-hidden rounded-xl border-2 transition-all ${
                    idx === activeIdx
                      ? 'border-[#171717] shadow-xs'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt=""
                    className="aspect-[16/10] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
