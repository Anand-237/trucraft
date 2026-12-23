import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, Building2, CheckCircle2, Compass } from 'lucide-react';

interface StatMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const IMPACT_METRICS: StatMetric[] = [
  {
    id: 'turnkey',
    target: 100,
    suffix: '%',
    label: 'Turnkey Accountability',
    detail: 'Single-point ownership from blueprint to handover',
    accent: '#8CCCEB',
    icon: CheckCircle2,
  },
  {
    id: 'stages',
    target: 6,
    suffix: '-Stage',
    label: 'Execution Cadence',
    detail: 'Structured governance, BOQ clarity & snag audits',
    accent: '#A60000',
    icon: Compass,
  },
  {
    id: 'practices',
    target: 5,
    suffix: '+',
    label: 'Specialized Practices',
    detail: 'Turnkey, IT, Labs, Commercial & Residential',
    accent: '#F5CE22',
    icon: Building2,
  },
  {
    id: 'scope',
    target: 360,
    suffix: '°',
    label: 'Integrated MEP & Millwork',
    detail: 'HVAC, lighting, acoustics, glazing & custom joinery',
    accent: '#8CCCEB',
    icon: Award,
  },
];

function AnimatedCounter({
  target,
  suffix,
  active,
  reduced,
}: {
  target: number;
  suffix: string;
  active: boolean;
  reduced: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduced || !active) return;

    let frameId = 0;
    const durationMs = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, reduced, target]);

  const displayValue = reduced ? target : value;

  return (
    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
      {displayValue}
      <span className="text-[#171717]/80">{suffix}</span>
    </span>
  );
}

export function ImpactStatsSection() {
  const stripRef = useRef<HTMLElement>(null);
  const inView = useInView(stripRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      ref={stripRef}
      aria-label="Key Execution Benchmarks"
      className="relative border-y border-[#8CCCEB]/45 bg-white py-10 sm:py-12"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {IMPACT_METRICS.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-start gap-4 rounded-2xl border border-[#8CCCEB]/55 bg-[#EFF8FD] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8CCCEB] hover:bg-white hover:shadow-[0_14px_32px_-16px_rgba(23,23,23,0.12)]"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#171717] shadow-xs ring-1 ring-[#8CCCEB]/55 transition-colors group-hover:bg-[#DFF2FC]"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <AnimatedCounter
                      target={metric.target}
                      suffix={metric.suffix}
                      active={inView}
                      reduced={prefersReduced}
                    />
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: metric.accent }}
                    />
                  </div>
                  <p className="text-sm font-bold text-[#171717]">{metric.label}</p>
                  <p className="text-xs leading-relaxed text-[#4A5568]">{metric.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
