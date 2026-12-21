import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  BASE_DRIPSTICK_PRICE,
  DIP_OPTIONS,
  SIGNATURE_MENU,
  TOPPING_OPTIONS,
  WAFFLE_OPTIONS,
} from '../data/dripstickData';
import type { MenuItem, PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface MenuPageProps {
  onAddCustom: (payload: {
    name: string;
    subtitle: string;
    unitPrice: number;
    image: string;
  }) => void;
  onAddSignature: (item: MenuItem) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenTray: () => void;
}

export function MenuPage({
  onAddCustom,
  onAddSignature,
  onNavigate,
  onOpenTray,
}: MenuPageProps) {
  const [selectedWaffleId, setSelectedWaffleId] = useState(WAFFLE_OPTIONS[0].id);
  const [selectedDipId, setSelectedDipId] = useState(DIP_OPTIONS[0].id);
  const [selectedToppingIds, setSelectedToppingIds] = useState<string[]>([
    'oreo',
    'choc-chips',
  ]);
  const [addedBanner, setAddedBanner] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const activeWaffle =
    WAFFLE_OPTIONS.find((w) => w.id === selectedWaffleId) || WAFFLE_OPTIONS[0];
  const activeDip = DIP_OPTIONS.find((d) => d.id === selectedDipId) || DIP_OPTIONS[0];
  const activeToppings = TOPPING_OPTIONS.filter((t) => selectedToppingIds.includes(t.id));

  const customPrice =
    BASE_DRIPSTICK_PRICE +
    activeWaffle.priceDelta +
    activeDip.priceDelta +
    activeToppings.reduce((sum, t) => sum + t.priceDelta, 0);

  const toggleTopping = (id: string) => {
    setAddedBanner(false);
    setSelectedToppingIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((t) => t !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleMakeCustom = () => {
    const toppingsText = activeToppings.length
      ? activeToppings.map((t) => t.name).join(', ')
      : 'No toppings';
    onAddCustom({
      name: `Custom ${activeDip.name} DripStick`,
      subtitle: `${activeWaffle.name} · ${toppingsText}`,
      unitPrice: customPrice,
      image: activeDip.previewImage,
    });
    setAddedBanner(true);
  };

  const handleQuickAddSignature = (item: MenuItem) => {
    onAddSignature(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1600);
  };

  const previewIsBueno = activeDip.id === 'bueno';

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
      {/* Page Title */}
      <div className="border-b border-dark-outline-variant pb-6">
        <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
          The Tasting Atelier
        </p>
        <h1 className="font-headline text-[42px] leading-[1.06] sm:text-[60px] font-bold tracking-[-0.02em] text-dark-on-surface mt-1">
          Build Your DripStick
        </h1>
        <p className="font-body text-[16px] sm:text-[17px] leading-relaxed text-dark-on-surface-variant max-w-[60ch] mt-2">
          Four steps to your custom vertical cone waffle on a stick. Warm Belgian dips and crisp toppings layered to order.
        </p>
      </div>

      {/* 4-Step Interactive Configurator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Step 1: Waffle */}
          <div className="p-6 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant">
            <h2 className="font-headline text-[24px] font-semibold text-dark-primary mb-4">
              Step 1 · Choose your waffle
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {WAFFLE_OPTIONS.map((waffle) => {
                const selected = waffle.id === selectedWaffleId;
                return (
                  <button
                    key={waffle.id}
                    type="button"
                    onClick={() => {
                      setSelectedWaffleId(waffle.id);
                      setAddedBanner(false);
                    }}
                    className={`p-4 rounded-xl text-left cursor-pointer transition-all duration-150 ${
                      selected
                        ? 'border-2 border-dark-primary bg-dark-surface-container'
                        : 'border border-dark-outline-variant bg-dark-surface hover:border-dark-outline'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-title text-[16px] font-semibold text-dark-on-surface">
                        {waffle.displayLabel}
                      </p>
                      {waffle.priceDelta > 0 && (
                        <span className="font-mono text-[12px] text-dark-primary tabular-nums">
                          +₹{waffle.priceDelta}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-[13px] text-dark-on-surface-variant mt-0.5">
                      {waffle.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Dip */}
          <div className="p-6 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant">
            <h2 className="font-headline text-[24px] font-semibold text-dark-primary mb-4">
              Step 2 · Pick your dip
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {DIP_OPTIONS.map((dip) => {
                const selected = dip.id === selectedDipId;
                return (
                  <button
                    key={dip.id}
                    type="button"
                    onClick={() => {
                      setSelectedDipId(dip.id);
                      setAddedBanner(false);
                    }}
                    className={`p-4 rounded-xl text-left cursor-pointer transition-all duration-150 ${
                      selected
                        ? 'border-2 border-dark-primary bg-dark-surface-container'
                        : 'border border-dark-outline-variant bg-dark-surface hover:border-dark-outline'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        aria-hidden="true"
                        className="w-4 h-4 rounded-full border border-white/15 shrink-0"
                        style={{ backgroundColor: dip.swatchHex }}
                      />
                      {dip.priceDelta > 0 && (
                        <span className="font-mono text-[12px] text-dark-primary tabular-nums">
                          +₹{dip.priceDelta}
                        </span>
                      )}
                    </div>
                    <p className="font-title text-[15px] font-semibold text-dark-on-surface">
                      {dip.name}
                    </p>
                    <p className="font-body text-[13px] text-dark-on-surface-variant mt-0.5">
                      {dip.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Toppings */}
          <div className="p-6 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h2 className="font-headline text-[24px] font-semibold text-dark-primary">
                Step 3 · Load your toppings
              </h2>
              <span className="font-mono text-[12px] text-dark-on-surface-variant tabular-nums">
                {selectedToppingIds.length} / 3 selected
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {TOPPING_OPTIONS.map((topping) => {
                const active = selectedToppingIds.includes(topping.id);
                const disabled = !active && selectedToppingIds.length >= 3;
                return (
                  <button
                    key={topping.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => toggleTopping(topping.id)}
                    className={`px-4 py-2.5 rounded-full font-label text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary cursor-pointer'
                        : disabled
                          ? 'bg-dark-surface border border-dark-outline-variant/50 text-dark-outline opacity-60 cursor-not-allowed'
                          : 'bg-dark-surface border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary cursor-pointer'
                    }`}
                  >
                    {topping.name}
                    <span className="ml-1.5 font-mono text-[11px] opacity-80 tabular-nums">
                      +₹{topping.priceDelta}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 4: Sticky Live Preview */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 p-6 sm:p-8 rounded-3xl bg-dark-surface-container border border-dark-primary flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
              Step 4 · Get your DripStick
            </span>
            <span className="font-mono text-[18px] font-medium text-dark-on-surface tabular-nums">
              ₹{customPrice}
            </span>
          </div>

          <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl border border-dark-outline-variant bg-[#120A07]">
            <SafeImage
              src={activeDip.previewImage}
              alt={`${activeWaffle.name} dipped in ${activeDip.name}`}
              fallbackTitle={`${activeDip.name} DripStick`}
              className={`w-full h-full object-cover ${
                previewIsBueno
                  ? '[mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] scale-[1.06]'
                  : ''
              }`}
            />
          </div>

          <div>
            <p className="font-headline text-[26px] leading-tight font-semibold text-dark-on-surface">
              {activeWaffle.name}
            </p>
            <p className="font-body text-[15px] text-dark-primary mt-0.5">
              Dipped in {activeDip.name}
            </p>
            <p className="font-body text-[13px] text-dark-on-surface-variant mt-1">
              {activeToppings.length
                ? activeToppings.map((t) => t.name).join(', ')
                : 'No toppings selected'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleMakeCustom}
            className="w-full py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all"
          >
            Make My DripStick
          </button>

          {addedBanner && (
            <div className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-3.5 text-center flex flex-col gap-2">
              <p className="font-body text-[13px] text-dark-primary inline-flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4 shrink-0" />
                Added to your tasting tray!
              </p>
              <div className="flex items-center justify-center gap-4 text-[13px] font-label font-semibold">
                <button
                  type="button"
                  onClick={onOpenTray}
                  className="text-dark-on-surface underline underline-offset-4 hover:text-dark-primary cursor-pointer"
                >
                  Open Tray
                </button>
                <span className="text-dark-outline" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('outlets')}
                  className="text-dark-on-surface underline underline-offset-4 hover:text-dark-primary cursor-pointer"
                >
                  Outlets &amp; Order
                </button>
              </div>
            </div>
          )}
        </aside>
      </section>

      {/* Full Signature Menu Grid */}
      <section className="pt-8 border-t border-dark-outline-variant flex flex-col gap-8">
        <div>
          <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
            Curated Combinations
          </p>
          <h2 className="font-headline text-[34px] sm:text-[42px] font-bold text-dark-on-surface mt-1">
            Signature Menu
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIGNATURE_MENU.map((item) => {
            const isBueno = item.id === 'bueno-bliss';
            const justAdded = recentlyAddedId === item.id;
            return (
              <article
                key={item.id}
                className="bg-dark-surface-container-low rounded-2xl overflow-hidden border border-dark-outline-variant flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#120A07] border-b border-dark-outline-variant/60">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className={`w-full h-full object-cover ${
                        isBueno
                          ? '[mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] scale-[1.06]'
                          : ''
                      }`}
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-dark-primary">
                        {item.tag}
                      </span>
                      <span className="font-mono text-[14px] text-dark-on-surface tabular-nums">
                        ₹{item.price}
                      </span>
                    </div>
                    <h3 className="font-headline text-[22px] font-semibold text-dark-on-surface">
                      {item.name}
                    </h3>
                    <p className="font-body text-[13px] leading-relaxed text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => handleQuickAddSignature(item)}
                    className={`w-full py-2.5 rounded-full font-label text-[13px] font-semibold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                      justAdded
                        ? 'bg-dark-surface-container border border-dark-primary text-dark-primary'
                        : 'border border-dark-primary text-dark-primary hover:bg-dark-primary hover:text-dark-on-primary'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added to Tray
                      </>
                    ) : (
                      'Add to Tray'
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
