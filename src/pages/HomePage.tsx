import { useState, type MouseEvent } from 'react';
import { ASSETS, CRAFT_MARQUEE, SIGNATURE_MENU, TESTIMONIALS } from '../data/dripstickData';
import type { MenuItem, PageRoute } from '../types';
import { RitualShowcase } from '../components/RitualShowcase';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOrderSignature: (item: MenuItem) => void;
  onBuildWithDip: (dipId: string) => void;
}

export function HomePage({ onNavigate, onOrderSignature, onBuildWithDip }: HomePageProps) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });
  const showstoppers = SIGNATURE_MENU.filter((item) => item.featured);

  const handleHeroMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const scrollToShowstoppers = () => {
    const el = document.getElementById('showstoppers');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Asymmetric Midnight Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-dark-outline-variant">
        <div
          onMouseMove={handleHeroMove}
          onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
          className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between bg-dark-surface-container-low cocoa-grain relative overflow-hidden"
        >
          {/* Subtle cursor-reactive warm champagne glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(229, 180, 123, 0.13), transparent 70%)`,
            }}
          />

          {/* Decorative animated cocoa drip edge */}
          <svg
            viewBox="0 0 600 48"
            fill="none"
            preserveAspectRatio="none"
            className="absolute top-0 left-0 w-full h-10 pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M0 0H600V12C540 12 520 38 480 38C440 38 420 14 360 14C300 14 280 44 230 44C180 44 160 16 100 16C50 16 30 32 0 24V0Z"
              fill="#291A14"
              className="drip-animate"
            />
          </svg>

          <p className="relative z-10 font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary pt-6">
            Nocturne Edition · Single-Origin Couverture
          </p>

          <div className="relative z-10 my-10 lg:my-12">
            <h1 className="font-headline text-[48px] leading-[1.04] sm:text-[62px] lg:text-[68px] font-bold tracking-[-0.02em] text-dark-on-surface text-balance">
              Stick. <em className="text-dark-primary italic font-semibold">Dip.</em> Love.
            </h1>
            <p className="font-body text-[16px] sm:text-[17px] leading-[1.6] text-dark-on-surface-variant max-w-[52ch] mt-5">
              Cone-shaped waffles. Loaded with chocolate. Made to be loved. Crafted fresh to order in warm Belgian couverture and gilded street-style crunch.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-7 py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[13px] sm:text-[14px] font-semibold tracking-wide uppercase cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Build Your DripStick
            </button>
            <button
              type="button"
              onClick={scrollToShowstoppers}
              className="px-7 py-3.5 rounded-full border border-dark-outline-variant text-dark-on-surface font-label text-[13px] sm:text-[14px] font-semibold tracking-wide uppercase cursor-pointer hover:border-dark-primary hover:text-dark-primary transition-colors whitespace-nowrap"
            >
              Show Stoppers
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-dark-surface relative overflow-hidden group">
          <SafeImage
            src={ASSETS.heroWaffleDrip}
            alt="Cone-shaped Belgian waffle on a stick with dark chocolate dripping"
            fallbackTitle="Signature Dark Chocolate DripStick"
            className="w-full h-[380px] sm:h-[460px] lg:h-full lg:min-h-[540px] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-dark-surface/80 via-dark-surface/20 to-transparent" />
        </div>
      </section>

      {/* Kinetic Craft Ribbon */}
      <div
        aria-label="DripStick craft highlights"
        className="marquee-wrap overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container-lowest py-3.5 select-none"
      >
        <div className="marquee-track">
          {[...CRAFT_MARQUEE, ...CRAFT_MARQUEE].map((line, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-6 font-label text-[12px] uppercase tracking-[0.16em] text-dark-on-surface-variant whitespace-nowrap"
            >
              <span>{line}</span>
              <span aria-hidden="true" className="text-dark-primary">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Three-Act Craft Showcase */}
      <RitualShowcase onBuildWithDip={onBuildWithDip} />

      {/* Our Story */}
      <section className="py-16 lg:py-20 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-5 items-center">
          <div className="col-span-7 rounded-2xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low group">
            <SafeImage
              src={ASSETS.storyPouringChocolate}
              alt="Pouring warm Belgian chocolate over cone waffles"
              fallbackTitle="Belgian Couverture Pour"
              className="w-full h-72 sm:h-80 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="col-span-5 rounded-2xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low group">
            <SafeImage
              src={ASSETS.storyFriendsEnjoying}
              alt="Friends enjoying DripStick waffles at night"
              fallbackTitle="DripStick Night Culture"
              className="w-full h-56 sm:h-64 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
            Our Story
          </p>
          <h2 className="font-headline text-[34px] leading-[1.12] sm:text-[46px] font-bold tracking-[-0.015em] text-dark-on-surface text-balance">
            It started with one simple idea: make waffles more fun.
          </h2>
          <p className="font-body text-[16px] sm:text-[17px] leading-[1.6] text-dark-on-surface-variant max-w-[58ch]">
            By shaping crisp, golden batter into a vertical cone on a stick, DripStick turns an indulgent chocolate ritual into effortless street culture—made to walk, share, and photograph.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-5 mt-2 border-t border-dark-outline-variant">
            <div>
              <p className="font-mono text-[22px] sm:text-[26px] font-medium text-dark-primary tabular-nums">
                24
              </p>
              <p className="font-body text-[12px] text-dark-on-surface-variant mt-0.5">
                Active outlets
              </p>
            </div>
            <div>
              <p className="font-mono text-[22px] sm:text-[26px] font-medium text-dark-primary tabular-nums">
                6
              </p>
              <p className="font-body text-[12px] text-dark-on-surface-variant mt-0.5">
                Warm dip baths
              </p>
            </div>
            <div>
              <p className="font-mono text-[22px] sm:text-[26px] font-medium text-dark-primary tabular-nums">
                1:30 AM
              </p>
              <p className="font-body text-[12px] text-dark-on-surface-variant mt-0.5">
                Late-night close
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly Show Stoppers */}
      <section
        id="showstoppers"
        className="py-16 lg:py-20 px-6 bg-dark-surface-container-low border-y border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
                This Month&apos;s Show Stoppers
              </p>
              <h2 className="font-headline text-[36px] leading-[1.1] sm:text-[48px] font-bold tracking-[-0.015em] text-dark-on-surface mt-1">
                Signature Creations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="self-start md:self-auto px-6 py-2.5 rounded-full border border-dark-primary text-dark-primary font-label text-[13px] sm:text-[14px] font-semibold cursor-pointer hover:bg-dark-primary hover:text-dark-on-primary transition-colors whitespace-nowrap"
            >
              Explore Full Menu
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showstoppers.map((item) => {
              const isBueno = item.id === 'bueno-bliss';
              return (
                <article
                  key={item.id}
                  className="bg-dark-surface rounded-2xl overflow-hidden border border-dark-outline-variant flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-dark-primary/70 group"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#120A07] border-b border-dark-outline-variant/60">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                          isBueno
                            ? '[mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] scale-[1.06] group-hover:scale-[1.1]'
                            : ''
                        }`}
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-dark-primary">
                          {item.tag}
                        </span>
                        <span className="font-mono text-[14px] text-dark-on-surface tabular-nums">
                          ₹{item.price}
                        </span>
                      </div>
                      <h3 className="font-headline text-[24px] leading-tight font-semibold text-dark-on-surface tracking-wide">
                        {item.name}
                      </h3>
                      <p className="font-body text-[14px] leading-relaxed text-dark-on-surface-variant">
                        {item.description}
                      </p>
                      <p className="font-body text-[12px] italic text-dark-secondary pt-1">
                        {item.tastingNotes}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onOrderSignature(item)}
                      className="w-full py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all"
                    >
                      Order Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof: Seen. Shared. Dripped. */}
      <section className="py-16 lg:py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-primary">
              Community &amp; Creators
            </p>
            <h2 className="font-headline text-[34px] leading-[1.1] sm:text-[48px] font-bold tracking-[-0.015em] text-dark-on-surface mt-1">
              SEEN. SHARED. DRIPPED.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('outlets')}
            className="self-start md:self-auto px-6 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-[13px] sm:text-[14px] font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Find An Outlet
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="p-6 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-6"
            >
              <p className="font-body text-[16px] sm:text-[17px] leading-[1.55] text-dark-on-surface">
                {t.quote}
              </p>
              <footer className="font-label text-[12px] font-semibold text-dark-primary tracking-wide">
                {t.author} · {t.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
