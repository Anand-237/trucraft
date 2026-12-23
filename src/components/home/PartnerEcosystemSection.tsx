import { useState } from 'react';
import {
  AirVent,
  Cpu,
  Grid2x2,
  Hammer,
  Layers,
  Lightbulb,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { DIRECTOR_PROFILE } from '../../data/siteData';
import { ClientLogoMarquee } from '../common/ClientLogoMarquee';

interface EcosystemPartnerItem {
  code: string;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ECOSYSTEM_ITEMS: EcosystemPartnerItem[] = [
  {
    code: 'AC-01',
    name: 'Acoustic Baffle & Ceiling Systems',
    category: 'Sound Attenuation',
    icon: Volume2,
  },
  {
    code: 'GL-02',
    name: 'Toughened Glass & Slim Mullions',
    category: 'Partition Engineering',
    icon: Grid2x2,
  },
  {
    code: 'LT-03',
    name: 'Linear Architectural Luminaires',
    category: 'Lux & Daylight Control',
    icon: Lightbulb,
  },
  {
    code: 'MP-04',
    name: 'HVAC, VRF & Clean-Air Spines',
    category: 'MEP Infrastructure',
    icon: AirVent,
  },
  {
    code: 'MW-05',
    name: 'Factory-Finished Timber Millwork',
    category: 'Bespoke Joinery',
    icon: Hammer,
  },
  {
    code: 'IT-06',
    name: 'Structured Power & Data Routing',
    category: 'IT Campus Readiness',
    icon: Cpu,
  },
  {
    code: 'SF-07',
    name: 'Modular Acoustic Carpet & Vinyl',
    category: 'Surface & Flooring',
    icon: Layers,
  },
  {
    code: 'QA-08',
    name: 'Fire-Rated & Safety Compliance',
    category: 'Commissioning QA',
    icon: ShieldCheck,
  },
];

export function PartnerEcosystemSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Clients, Partners and Engineering Ecosystem"
      className="relative overflow-hidden border-y border-[#8CCCEB]/45 bg-[#F7FAFC] py-12 sm:py-16"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* MIPL-Style Dual-Lane Clients & Partners Marquee */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]">
                <span className="h-2 w-2 rounded-full bg-[#A60000]" aria-hidden="true" />
                Clients &amp; Partners
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#171717] sm:text-2xl">
                {DIRECTOR_PROFILE.clientsHeading}
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A5568]">
              Leadership Project Portfolio Experience
            </p>
          </div>

          <ClientLogoMarquee
            items={DIRECTOR_PROFILE.clients}
            ariaLabel="Clients and Partners"
          />
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#8CCCEB]/40 pt-8 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#8CCCEB]" aria-hidden="true" />
              Material &amp; Engineering Ecosystem
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
              Vetted Disciplines Integrated Under One Roof
            </h3>
          </div>
        </div>
      </div>

      {/* Continuous monochrome-to-accent ecosystem marquee */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="mt-7 overflow-hidden motion-reduce:overflow-x-auto"
      >
        <div
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
          className="tc-ecosystem-marquee flex w-max"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-4 pr-4"
            >
              {ECOSYSTEM_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${item.code}-${copyIdx}`}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#8CCCEB]/55 bg-white px-5 py-3.5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8CCCEB] hover:bg-[#EFF8FD]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7FAFC] text-[#4A5568] ring-1 ring-[#8CCCEB]/45 transition-colors duration-300 group-hover:bg-[#BFE5FA] group-hover:text-[#171717]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="whitespace-nowrap">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4A5568] group-hover:text-[#A60000]">
                        {item.code} &bull; {item.category}
                      </p>
                      <p className="text-sm font-bold text-[#171717]">{item.name}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
