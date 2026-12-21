import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DIP_OPTIONS } from '../data/dripstickData';

interface RitualShowcaseProps {
  onBuildWithDip: (dipId: string) => void;
}

const RITUAL_STEPS = [
  {
    index: '01',
    title: 'The Cone',
    headline: 'Shatter-crisp honeycomb batter, baked vertically.',
    body: 'Every cone is pressed to order at 205°C in seasoned cast iron, creating deep pockets engineered to trap warm couverture from rim to tip.',
    specLabel: 'Iron Temp',
    specValue: '205°C · 110 sec',
  },
  {
    index: '02',
    title: 'The Dip',
    headline: 'Submerged into warm single-origin chocolate baths.',
    body: 'Choose your kettle below. Each dip is held in a continuous tempered flow at 42°C so the glaze sets glossy on the outside while staying lush underneath.',
    specLabel: 'Bath Temp',
    specValue: '42°C · 6 Couvertures',
  },
  {
    index: '03',
    title: 'The Love',
    headline: 'Hand-crushed crunch, served upright on beechwood.',
    body: 'Finished in seconds with crushed Oreo, caramelized Biscoff, KitKat shards, or dark chips — designed to walk, share, and hold with zero drip drama.',
    specLabel: 'Prep Time',
    specValue: '~3 min to counter',
  },
] as const;

export function RitualShowcase({ onBuildWithDip }: RitualShowcaseProps) {
  const [activeStep, setActiveStep] = useState(1); // Start on "The Dip" for immediate visual delight
  const [selectedDipId, setSelectedDipId] = useState(DIP_OPTIONS[0].id);

  const step = RITUAL_STEPS[activeStep];
  const dip = DIP_OPTIONS.find((d) => d.id === selectedDipId) || DIP_OPTIONS[0];

  return (
    <section className="py-16 lg:py-20 px-6 bg-dark-surface-container-lowest border-b border-dark-outline-variant cocoa-grain">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header + 3-Step Segmented Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
              The Craft Behind Every Cone
            </p>
            <h2 className="font-headline text-[34px] leading-[1.1] sm:text-[46px] font-bold tracking-[-0.015em] text-dark-on-surface mt-1">
              Three Acts of Indulgence
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="DripStick crafting steps"
            className="flex items-center gap-1 p-1 rounded-full bg-dark-surface-container-low border border-dark-outline-variant self-start"
          >
            {RITUAL_STEPS.map((s, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={s.index}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveStep(idx)}
                  className={`px-4 py-2 rounded-full font-label text-[12px] font-semibold tracking-wide transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {s.index}. {s.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Ritual Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden">
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[13px] text-dark-primary tabular-nums">
                {step.specLabel} · {step.specValue}
              </p>
              <h3 className="font-headline text-[30px] sm:text-[38px] leading-[1.12] font-bold text-dark-on-surface text-balance">
                {step.headline}
              </h3>
              <p className="font-body text-[15px] sm:text-[16px] leading-[1.65] text-dark-on-surface-variant max-w-[50ch]">
                {step.body}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {DIP_OPTIONS.map((option) => {
                  const selected = option.id === selectedDipId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setSelectedDipId(option.id);
                        setActiveStep(1);
                      }}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] font-label font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-dark-surface-container border border-dark-primary text-dark-on-surface'
                          : 'bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-outline'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full border border-white/20 shrink-0"
                        style={{ backgroundColor: option.swatchHex }}
                      />
                      {option.name}
                    </button>
                  );
                })}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onBuildWithDip(dip.id)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-[13px] font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Build With {dip.name}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Couverture Swatch & Rippling Pour Preview */}
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[360px] flex flex-col justify-between p-8 overflow-hidden border-t lg:border-t-0 lg:border-l border-dark-outline-variant transition-colors duration-500"
            style={{
              background: `radial-gradient(circle at 60% 30%, ${dip.swatchHex}55 0%, #140C09 72%)`,
            }}
          >
            {/* Dripping animated chocolate ribbon matching active dip */}
            <svg
              viewBox="0 0 600 96"
              fill="none"
              preserveAspectRatio="none"
              className="absolute top-0 left-0 w-full h-24 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M0 0H600V22C545 22 528 74 492 74C456 74 438 28 390 28C342 28 320 88 274 88C228 88 214 34 166 34C118 34 94 70 52 70C20 70 10 42 0 38V0Z"
                fill={dip.swatchHex}
                className="drip-animate"
              />
            </svg>

            <div className="relative z-10 mt-16 flex flex-col items-start gap-2">
              <span className="font-mono text-[12px] text-dark-primary uppercase tracking-[0.12em]">
                Active Kettle
              </span>
              <p className="font-headline text-[40px] sm:text-[52px] leading-none font-bold text-dark-on-surface">
                {dip.name}
              </p>
              <p className="font-body text-[15px] text-dark-on-surface-variant max-w-sm">
                {dip.subtitle}
                {dip.priceDelta > 0 ? ` · +₹${dip.priceDelta} pairing upgrade` : ' · Included in base cone'}
              </p>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[13px]">
              <span className="font-body text-dark-on-surface-variant">
                Paired with crisp golden, double cocoa, or red velvet cones.
              </span>
              <span className="font-mono text-dark-primary tabular-nums">
                {dip.swatchHex.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
