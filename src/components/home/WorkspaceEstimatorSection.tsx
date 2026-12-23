import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator, CheckCircle2, Layers, Ruler, Timer } from 'lucide-react';
import { KineticHeading } from '../common/KineticHeading';

type EnvironmentOption =
  | 'Corporate & IT Interiors'
  | 'Turnkey Interior Solutions'
  | 'Specialized Laboratory'
  | 'Commercial Spaces'
  | 'Residential';

type TierOption = 'Essential Fit-Out' | 'Executive Turnkey' | 'Bespoke Flagship';

const ENVIRONMENT_OPTIONS: {
  label: string;
  value: EnvironmentOption;
  sqFtPerUnit: number;
  unitLabel: string;
  defaultScopes: string[];
}[] = [
  {
    label: 'IT Campus & Corporate',
    value: 'Corporate & IT Interiors',
    sqFtPerUnit: 85,
    unitLabel: 'Workstations',
    defaultScopes: [
      '2D/3D Architectural Concept & Space Planning',
      'MEP, HVAC & Lighting Engineering',
      'Custom Joinery & Modular Workstations',
      'Full Turnkey Execution & Handover',
    ],
  },
  {
    label: 'Turnkey Full Office',
    value: 'Turnkey Interior Solutions',
    sqFtPerUnit: 95,
    unitLabel: 'Seat Capacity',
    defaultScopes: [
      '2D/3D Architectural Concept & Space Planning',
      'Civil & Partition Works',
      'MEP, HVAC & Lighting Engineering',
      'Full Turnkey Execution & Handover',
    ],
  },
  {
    label: 'Specialized Laboratory',
    value: 'Specialized Laboratory',
    sqFtPerUnit: 650,
    unitLabel: 'Technical Zones',
    defaultScopes: [
      '2D/3D Architectural Concept & Space Planning',
      'MEP, HVAC & Lighting Engineering',
      'Specialized Lab Utility Fit-Out',
      'Full Turnkey Execution & Handover',
    ],
  },
  {
    label: 'Commercial Spaces',
    value: 'Commercial Spaces',
    sqFtPerUnit: 120,
    unitLabel: 'Occupancy Seats',
    defaultScopes: [
      '2D/3D Architectural Concept & Space Planning',
      'Civil & Partition Works',
      'MEP, HVAC & Lighting Engineering',
      'Full Turnkey Execution & Handover',
    ],
  },
  {
    label: 'Residential',
    value: 'Residential',
    sqFtPerUnit: 600,
    unitLabel: 'Living Zones',
    defaultScopes: [
      '2D/3D Architectural Concept & Space Planning',
      'Custom Joinery & Modular Workstations',
      'Full Turnkey Execution & Handover',
    ],
  },
];

const TIER_OPTIONS: {
  value: TierOption;
  summary: string;
  weekMultiplier: number;
}[] = [
  {
    value: 'Essential Fit-Out',
    summary: 'Clean modular partitioning, standard grid lighting & durable finishes',
    weekMultiplier: 1,
  },
  {
    value: 'Executive Turnkey',
    summary: 'Acoustic baffles, frameless glass cabins & integrated linear LEDs',
    weekMultiplier: 1.25,
  },
  {
    value: 'Bespoke Flagship',
    summary: 'Architectural timber millwork, custom niches & specialized MEP spines',
    weekMultiplier: 1.5,
  },
];

const AREA_PRESETS = [1500, 5000, 10000, 20000];

export function WorkspaceEstimatorSection() {
  const [envIdx, setEnvIdx] = useState(0);
  const [area, setArea] = useState(5000);
  const [tierIdx, setTierIdx] = useState(1);

  const selectedEnv = ENVIRONMENT_OPTIONS[envIdx];
  const selectedTier = TIER_OPTIONS[tierIdx];

  const estimate = useMemo(() => {
    const unitEstimate = Math.max(2, Math.round(area / selectedEnv.sqFtPerUnit));
    const unitMin = Math.max(1, Math.floor(unitEstimate * 0.9));
    const unitMax = Math.ceil(unitEstimate * 1.12);

    const baseWeeks = Math.max(4, Math.round((4 + area / 1800) * selectedTier.weekMultiplier));
    const weeksMax = baseWeeks + 2;

    const timelineBucket =
      baseWeeks <= 6 ? 'Immediate (Within 30 Days)' : 'Within 1–3 Months';

    return {
      capacityRange: `${unitMin.toLocaleString('en-IN')}–${unitMax.toLocaleString('en-IN')} ${selectedEnv.unitLabel}`,
      timelineRange: `${baseWeeks}–${weeksMax} Weeks`,
      timelineBucket,
      notes: `Estimated via Workspace Calculator: ${selectedEnv.label}, ~${area.toLocaleString('en-IN')} sq. ft., ${selectedTier.value} tier (approx. ${unitMin}–${unitMax} ${selectedEnv.unitLabel}, ${baseWeeks}–${weeksMax} weeks target).`,
    };
  }, [area, selectedEnv, selectedTier]);

  return (
    <section
      id="workspace-estimator"
      aria-labelledby="estimator-heading"
      className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="rounded-[28px] border border-[#8CCCEB]/70 bg-gradient-to-br from-[#EFF8FD] via-white to-[#DFF2FC]/65 p-6 shadow-[0_20px_54px_-20px_rgba(23,23,23,0.1)] sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Interactive Controls */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8CCCEB]/70 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]">
                  <Calculator className="h-3.5 w-3.5 text-[#A60000]" aria-hidden="true" />
                  Interactive Space Estimator
                </span>
                <KineticHeading
                  id="estimator-heading"
                  as="h2"
                  trigger="inView"
                  text="Plan Your Space Capacity & Timeline"
                  className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl lg:text-4xl"
                />
                <p className="max-w-2xl text-sm leading-relaxed text-[#4A5568] sm:text-base">
                  Configure your space category, approximate square footage, and specification tier
                  to preview indicative capacity and delivery cadence—then carry it directly into
                  your quote brief.
                </p>
              </div>

              {/* Environment Selector */}
              <div className="space-y-2.5">
                <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  1. Space Environment
                </span>
                <div className="flex flex-wrap gap-2">
                  {ENVIRONMENT_OPTIONS.map((opt, idx) => {
                    const active = idx === envIdx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setEnvIdx(idx)}
                        className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border border-[#8CCCEB] bg-[#BFE5FA] text-[#171717] shadow-xs'
                            : 'border border-[#8CCCEB]/55 bg-white text-[#171717] hover:bg-[#DFF2FC]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Area Slider */}
              <div className="space-y-3 rounded-2xl border border-[#8CCCEB]/55 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="estimator-area-range"
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]"
                  >
                    <Ruler className="h-4 w-4 text-[#171717]" aria-hidden="true" />
                    2. Approximate Area
                  </label>
                  <span className="rounded-full bg-[#EFF8FD] px-3.5 py-1 font-mono text-sm font-bold text-[#171717] border border-[#8CCCEB]/65">
                    {area.toLocaleString('en-IN')} sq. ft.
                  </span>
                </div>

                <input
                  id="estimator-area-range"
                  type="range"
                  min={500}
                  max={25000}
                  step={250}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DFF2FC] accent-[#171717]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[11px] text-[#4A5568]">500 sq. ft.</span>
                  <div className="flex flex-wrap gap-1.5">
                    {AREA_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setArea(preset)}
                        className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          area === preset
                            ? 'bg-[#171717] text-white'
                            : 'bg-[#EFF8FD] text-[#171717] hover:bg-[#DFF2FC]'
                        }`}
                      >
                        {preset.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-[#4A5568]">25,000 sq. ft.</span>
                </div>
              </div>

              {/* Execution Tier */}
              <div className="space-y-2.5">
                <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  3. Specification &amp; Finish Tier
                </span>
                <div className="grid gap-3 sm:grid-cols-3">
                  {TIER_OPTIONS.map((tier, idx) => {
                    const active = idx === tierIdx;
                    return (
                      <button
                        key={tier.value}
                        type="button"
                        onClick={() => setTierIdx(idx)}
                        className={`rounded-2xl border p-3.5 text-left transition-all ${
                          active
                            ? 'border-[#8CCCEB] bg-[#DFF2FC] shadow-xs'
                            : 'border-[#8CCCEB]/50 bg-white hover:bg-[#EFF8FD]'
                        }`}
                      >
                        <p className="text-xs font-bold text-[#171717] sm:text-sm">{tier.value}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#4A5568]">
                          {tier.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Calculation Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#8CCCEB] bg-white p-6 shadow-[0_18px_42px_-16px_rgba(23,23,23,0.12)] sm:p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-[#8CCCEB]/45 pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A60000]">
                      Live Project Snapshot
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold text-[#171717]">
                      {selectedEnv.label}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#EFF8FD] border border-[#8CCCEB]/65 px-3 py-1 font-mono text-[11px] font-semibold text-[#171717]">
                    {selectedTier.value}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#8CCCEB]/50 bg-[#EFF8FD] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#4A5568]">
                      <Layers className="h-3.5 w-3.5 text-[#171717]" aria-hidden="true" />
                      Indicative Scale
                    </div>
                    <p className="mt-1.5 text-lg font-extrabold text-[#171717]">
                      {estimate.capacityRange}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#8CCCEB]/50 bg-[#EFF8FD] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#4A5568]">
                      <Timer className="h-3.5 w-3.5 text-[#171717]" aria-hidden="true" />
                      Estimated Schedule
                    </div>
                    <p className="mt-1.5 text-lg font-extrabold text-[#171717]">
                      {estimate.timelineRange}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#171717]">
                    Recommended Turnkey Scope
                  </p>
                  <ul className="space-y-2">
                    {selectedEnv.defaultScopes.map((scope) => (
                      <li
                        key={scope}
                        className="flex items-center gap-2.5 text-xs font-medium text-[#171717] sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8CCCEB]" aria-hidden="true" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    to="/quote"
                    state={{
                      serviceCategory: selectedEnv.value,
                      areaSqFt: `${area.toLocaleString('en-IN')} sq. ft.`,
                      timeline: estimate.timelineBucket,
                      scopes: selectedEnv.defaultScopes,
                      notes: estimate.notes,
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#8CCCEB] bg-[#BFE5FA] px-6 py-3 text-sm font-semibold text-[#171717] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8CCCEB]"
                  >
                    <span>Send Estimate to Quote Brief</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <p className="mt-2.5 text-center text-[11px] text-[#4A5568]">
                    Indicative planning figures only — finalized after site survey and BOQ review.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
