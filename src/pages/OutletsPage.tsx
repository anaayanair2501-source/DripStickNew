import { useState } from 'react';
import { Bike, Check, Copy, MapPin, PartyPopper, Store } from 'lucide-react';
import { CITY_META, OUTLETS, SIGNATURE_MENU } from '../data/dripstickData';
import type { CityName, MenuItem, OrderMode, Outlet, PageRoute } from '../types';

interface OutletsPageProps {
  selectedOutlet: Outlet;
  onSelectOutlet: (outlet: Outlet) => void;
  onSetOrderMode: (mode: OrderMode) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenTray: () => void;
  onAddSignature: (item: MenuItem) => void;
}

const CITIES: CityName[] = ['Mumbai', 'Pune', 'Bengaluru'];

export function OutletsPage({
  selectedOutlet,
  onSelectOutlet,
  onSetOrderMode,
  onNavigate,
  onOpenTray,
  onAddSignature,
}: OutletsPageProps) {
  const [activeCity, setActiveCity] = useState<CityName>(selectedOutlet.city);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cityOutlets = OUTLETS.filter((o) => o.city === activeCity);
  const focusedOutlet =
    selectedOutlet.city === activeCity ? selectedOutlet : cityOutlets[0];

  const housePairing =
    SIGNATURE_MENU.find((item) => item.id === focusedOutlet.pairingId) || SIGNATURE_MENU[0];

  const handleCityChange = (city: CityName) => {
    setActiveCity(city);
    const firstInCity = OUTLETS.find((o) => o.city === city);
    if (firstInCity) {
      onSelectOutlet(firstInCity);
    }
  };

  const handleScrollLocator = () => {
    onSetOrderMode('pickup');
    const el = document.getElementById('outlet-locator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyAddress = (outlet: Outlet) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(outlet.address).catch(() => {});
    }
    setCopiedId(outlet.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === outlet.id ? null : curr));
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
      {/* Order Now Modes */}
      <section id="order-modes" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-6">
          <div>
            <Store className="w-8 h-8 text-dark-primary mb-3" strokeWidth={1.7} aria-hidden="true" />
            <h2 className="font-headline text-[24px] font-semibold text-dark-on-surface">
              ORDER FOR PICKUP
            </h2>
            <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant mt-1">
              Choose your nearest outlet below and skip the counter queue.
            </p>
          </div>
          <button
            type="button"
            onClick={handleScrollLocator}
            className="w-full py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            Select Outlet
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-6">
          <div>
            <Bike className="w-8 h-8 text-dark-primary mb-3" strokeWidth={1.7} aria-hidden="true" />
            <h2 className="font-headline text-[24px] font-semibold text-dark-on-surface">
              ORDER FOR DELIVERY
            </h2>
            <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant mt-1">
              Warm waffles and sealed dip pots delivered straight to your door.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSetOrderMode('delivery');
              onNavigate('menu');
            }}
            className="w-full py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            Build &amp; Deliver
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-6">
          <div>
            <PartyPopper className="w-8 h-8 text-dark-primary mb-3" strokeWidth={1.7} aria-hidden="true" />
            <h2 className="font-headline text-[24px] font-semibold text-dark-on-surface">
              ORDER FOR AN EVENT
            </h2>
            <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant mt-1">
              Party boxes and live waffle bars for campus and corporate events.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catering')}
            className="w-full py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            Book Catering
          </button>
        </div>
      </section>

      {/* Outlet Locator */}
      <section id="outlet-locator" className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
              Live Outlet Directory
            </p>
            <h1 className="font-headline text-[38px] leading-[1.08] sm:text-[48px] font-bold text-dark-on-surface mt-1">
              FIND YOUR DRIP.
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {CITIES.map((city) => {
              const active = activeCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleCityChange(city)}
                  className={`px-4 py-2 rounded-full font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary'
                  }`}
                >
                  {CITY_META[city].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Outlet List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {cityOutlets.map((outlet) => {
              const isSelected = focusedOutlet.id === outlet.id;
              return (
                <article
                  key={outlet.id}
                  onClick={() => onSelectOutlet(outlet)}
                  className={`p-5 rounded-2xl flex items-center justify-between gap-4 cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? 'bg-dark-surface-container border-2 border-dark-primary'
                      : 'bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-outline'
                  }`}
                >
                  <div className="min-w-0">
                    <h3 className="font-title text-[16px] font-semibold text-dark-on-surface truncate">
                      {outlet.name}
                    </h3>
                    <p className="font-body text-[13px] text-dark-on-surface-variant mt-0.5 truncate">
                      {outlet.vibe}
                    </p>
                    <p className="font-mono text-[12px] text-dark-primary mt-1 tabular-nums">
                      {outlet.hours} · ~{outlet.waitMinutes} min prep
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectOutlet(outlet);
                      onOpenTray();
                    }}
                    className="px-4 py-2 rounded-full border border-dark-primary text-dark-primary font-label text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-dark-primary hover:text-dark-on-primary transition-colors"
                  >
                    Order Here
                  </button>
                </article>
              );
            })}
          </div>

          {/* Interactive Cocoa Noir Outlet Network Map */}
          <div className="lg:col-span-7 rounded-3xl bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden flex flex-col">
            <div className="relative flex-1 min-h-[300px] bg-[#130C09] overflow-hidden">
              <svg
                viewBox="0 0 600 340"
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="cn-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#3D271E"
                      strokeWidth="0.6"
                      opacity="0.55"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="340" fill="url(#cn-grid)" />
                <path
                  d="M0 210 Q180 150 310 190 T600 120"
                  fill="none"
                  stroke="#5B3B2B"
                  strokeWidth="2.5"
                  opacity="0.55"
                />
                <path
                  d="M140 0 Q190 150 170 340"
                  fill="none"
                  stroke="#5B3B2B"
                  strokeWidth="1.8"
                  opacity="0.45"
                />
                <path
                  d="M420 0 Q370 180 460 340"
                  fill="none"
                  stroke="#5B3B2B"
                  strokeWidth="1.8"
                  opacity="0.45"
                />
              </svg>

              <div className="relative z-10 p-5 flex items-center justify-between gap-4 pointer-events-none">
                <div>
                  <h3 className="font-headline text-[24px] font-semibold text-dark-on-surface">
                    {CITY_META[activeCity].networkTitle}
                  </h3>
                  <p className="font-body text-[12px] text-dark-on-surface-variant">
                    {CITY_META[activeCity].regionNote}
                  </p>
                </div>
              </div>

              {cityOutlets.map((outlet) => {
                const isSelected = focusedOutlet.id === outlet.id;
                return (
                  <button
                    key={outlet.id}
                    type="button"
                    onClick={() => onSelectOutlet(outlet)}
                    style={{ left: `${outlet.mapX}%`, top: `${outlet.mapY}%` }}
                    aria-label={`Select ${outlet.name}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-full ${
                      isSelected ? 'z-20 scale-110' : 'z-10 opacity-80 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                        isSelected
                          ? 'bg-dark-primary text-dark-on-primary border-dark-on-surface shadow-lg'
                          : 'bg-dark-surface-container text-dark-primary border-dark-primary/70'
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                    </span>
                    <span className="font-label text-[11px] font-semibold px-2 py-0.5 rounded bg-dark-surface/90 text-dark-on-surface border border-dark-outline-variant whitespace-nowrap">
                      {outlet.area}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Outlet Detail Strip with House Pairing */}
            <div className="p-5 sm:p-6 bg-dark-surface-container border-t border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="min-w-0">
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-dark-primary">
                  Selected Counter · {focusedOutlet.vibe}
                </p>
                <h4 className="font-headline text-[22px] text-dark-on-surface mt-0.5">
                  {focusedOutlet.name}
                </h4>
                <p className="font-body text-[13px] text-dark-on-surface-variant mt-0.5">
                  {focusedOutlet.address}
                </p>
                <p className="font-mono text-[12px] text-dark-on-surface-variant mt-1.5 tabular-nums">
                  House pairing:{' '}
                  <span className="text-dark-primary font-medium">{housePairing.name}</span> · ₹{housePairing.price}
                </p>
              </div>
              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onAddSignature(housePairing)}
                  className="px-4 py-2 rounded-full bg-dark-primary text-dark-on-primary font-label text-[12px] font-semibold cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Add {housePairing.name.split(' ').slice(0, 2).join(' ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyAddress(focusedOutlet)}
                  className="px-4 py-2 rounded-full border border-dark-outline-variant text-dark-on-surface font-label text-[12px] font-semibold cursor-pointer hover:border-dark-primary hover:text-dark-primary transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  {copiedId === focusedOutlet.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-dark-primary" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
