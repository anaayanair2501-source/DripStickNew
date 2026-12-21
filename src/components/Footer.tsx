import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'menu', label: 'Menu' },
  { route: 'catering', label: 'Catering' },
  { route: 'opportunity', label: 'Opportunity' },
  { route: 'outlets', label: 'Outlets' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-headline text-[34px] leading-tight font-bold text-dark-primary tracking-[0.12em] uppercase">
            DRIPSTICK
          </p>
          <p className="font-body text-[13px] text-dark-on-surface-variant mt-1">
            stick, dip, love. · © DripStick. All Rights Reserved.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
          {FOOTER_LINKS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="font-body text-[13px] text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
