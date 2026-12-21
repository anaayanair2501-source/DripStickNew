import { useState } from 'react';
import { IceCreamCone, Menu, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  trayCount: number;
  onOpenTray: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'menu', label: 'Menu' },
  { route: 'catering', label: 'Catering' },
  { route: 'opportunity', label: 'Opportunity' },
  { route: 'outlets', label: 'Outlets' },
];

export function Header({ currentRoute, onNavigate, trayCount, onOpenTray }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  const handleOrderClick = () => {
    setMobileOpen(false);
    if (trayCount > 0) {
      onOpenTray();
    } else {
      onNavigate('outlets');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-dark-surface/95 backdrop-blur-sm border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-full pr-2"
        >
          <span className="w-9 h-9 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
            <IceCreamCone className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="font-headline text-[22px] leading-none font-semibold text-dark-primary tracking-[0.16em] uppercase whitespace-nowrap">
            DRIPSTICK
          </span>
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative font-label text-[12px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 py-1.5 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded ${
                  active
                    ? 'text-dark-primary font-semibold'
                    : 'text-dark-on-surface-variant hover:text-dark-primary font-medium'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-dark-primary"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (with mobile drawer trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOrderClick}
            className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[13px] sm:text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface focus-visible:ring-dark-primary"
          >
            {trayCount > 0 ? `Order Now (${trayCount})` : 'Order Now'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`w-full text-left px-4 py-3 rounded-xl font-label text-[13px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                  active
                    ? 'bg-dark-surface-container text-dark-primary font-semibold'
                    : 'text-dark-on-surface-variant hover:text-dark-primary hover:bg-dark-surface-container/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
