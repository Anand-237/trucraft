import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'framer-motion';

interface SiteIntroPortalProps {
  onComplete: () => void;
}

export function SiteIntroPortal({ onComplete }: SiteIntroPortalProps) {
  const prefersReduced = useReducedMotion();
  const maskId = useId().replace(/:/g, '');
  const bgGradientId = `${maskId}-bg`;
  const gridPatternId = `${maskId}-grid`;
  const textBlurId = `${maskId}-blur`;

  const textGroupRef = useRef<SVGGElement>(null);
  const textElRef = useRef<SVGTextElement>(null);
  const blurFilterRef = useRef<SVGFEGaussianBlurElement>(null);
  const stemRef = useRef<{ x: number; y: number }>({ x: 720, y: 450 });

  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));
  const [exiting, setExiting] = useState(false);

  // Keep SVG pixel viewBox synced cleanly with viewport dimensions
  useEffect(() => {
    const updateSize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Locate the solid vertical stem of the central "R" in TRUCRAFT in SVG coordinates
  useLayoutEffect(() => {
    const measureStem = () => {
      const el = textElRef.current;
      if (!el) return;
      try {
        const charBox = el.getExtentOfChar(4);
        if (charBox.width > 0 && charBox.height > 0) {
          stemRef.current = {
            x: charBox.x + charBox.width * 0.2,
            y: charBox.y + charBox.height * 0.5,
          };
          return;
        }
      } catch {
        // Fallback below if glyph extent is unavailable
      }
      stemRef.current = { x: viewport.w * 0.525, y: viewport.h * 0.5 };
    };

    measureStem();
    void document.fonts?.ready.then(measureStem);
  }, [viewport.w, viewport.h]);

  // Lock page scrolling while the intro covers the screen
  useEffect(() => {
    if (exiting) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExiting(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [exiting]);

  // Drive slow 60fps zoom & progressive blur strictly on the cutout text while keeping background static
  useEffect(() => {
    if (prefersReduced) {
      const t = window.setTimeout(() => setExiting(true), 250);
      return () => window.clearTimeout(t);
    }

    const controls = animate(0, 1, {
      duration: 3.65,
      ease: 'linear',
      onUpdate: (t) => {
        // Phase 1 (0..0.30): gentle 1.00 -> 1.06 showcase with crisp edges
        // Phase 2 (0.30..1.00): smooth accelerated zoom 1.06 -> 92 into the live site
        let scale = 1;
        if (t <= 0.3) {
          const p = t / 0.3;
          const eased = 1 - Math.pow(1 - p, 3);
          scale = 1 + 0.06 * eased;
        } else {
          const p = (t - 0.3) / 0.7;
          const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          scale = 1.06 * Math.pow(90 / 1.06, eased);
        }

        const { x, y } = stemRef.current;
        if (textGroupRef.current) {
          textGroupRef.current.setAttribute(
            'transform',
            `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)}) translate(${(-x).toFixed(1)}, ${(-y).toFixed(1)})`
          );
        }

        // Progressive depth blur during zoom phase (0px until 34%, smoothly up to 14px)
        let blur = 0;
        if (t > 0.34) {
          const bp = (t - 0.34) / 0.66;
          blur = 14 * bp * bp;
        }
        if (blurFilterRef.current) {
          blurFilterRef.current.setAttribute('stdDeviation', blur.toFixed(2));
        }
      },
    });

    const fadeTimer = window.setTimeout(() => {
      setExiting(true);
    }, 3150);

    return () => {
      controls.stop();
      window.clearTimeout(fadeTimer);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!exiting) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 860);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete]);

  const fontSize = Math.min(Math.max(viewport.w * 0.155, 52), 224);

  return (
    <>
      {/* Static website-matched backdrop with transparent zooming + blurring TRUCRAFT cutout */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-0 z-[120] overflow-hidden ${
          exiting ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${viewport.w} ${viewport.h}`}
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <defs>
            {/* Matches the site's light-blue & architectural off-white backdrop */}
            <linearGradient id={bgGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFF2FC" />
              <stop offset="52%" stopColor="#EFF8FD" />
              <stop offset="100%" stopColor="#CBEBFA" />
            </linearGradient>

            {/* Matches .arch-grid-bg (56px subtle sky-blue grid) */}
            <pattern
              id={gridPatternId}
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 56 0 L 0 0 0 56"
                fill="none"
                stroke="#8CCCEB"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            </pattern>

            {/* Text-only blur filter during zoom */}
            <filter id={textBlurId} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur ref={blurFilterRef} in="SourceGraphic" stdDeviation="0" />
            </filter>

            {/* White keeps the static website-matched surface; black punches out transparent TRUCRAFT */}
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={viewport.w}
              height={viewport.h}
            >
              <rect x="0" y="0" width={viewport.w} height={viewport.h} fill="white" />
              <g ref={textGroupRef}>
                <text
                  ref={textElRef}
                  x={viewport.w / 2}
                  y={viewport.h / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="black"
                  filter={`url(#${textBlurId})`}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: `${fontSize}px`,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  TRUCRAFT
                </text>
              </g>
            </mask>
          </defs>

          {/* Static colored surface + architectural grid masked only by zooming TRUCRAFT text */}
          <g mask={`url(#${maskId})`}>
            <rect x="0" y="0" width={viewport.w} height={viewport.h} fill={`url(#${bgGradientId})`} />
            <rect x="0" y="0" width={viewport.w} height={viewport.h} fill={`url(#${gridPatternId})`} />
          </g>
        </svg>
      </motion.div>

      {/* Skip Intro control styled to match the site palette */}
      <motion.button
        type="button"
        onClick={() => setExiting(true)}
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 0.85 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className={`fixed right-5 bottom-5 z-[121] rounded-full border border-[#8CCCEB] bg-white/90 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717] shadow-xs backdrop-blur-sm transition-colors hover:bg-[#DFF2FC] ${
          exiting ? 'pointer-events-none' : ''
        }`}
      >
        Skip Intro
      </motion.button>
    </>
  );
}
