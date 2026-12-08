import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  pathname: string;
  onNavigate: (to: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', path: '/work' },
  { label: 'Product Lab', path: '/lab/analytico' },
  { label: 'Capabilities', path: '/capabilities' },
  { label: 'Engineering', path: '/engineering' },
  { label: 'About', path: '/about' },
];

export function Header({ pathname, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (path: string) => {
    if (path === '/work') return pathname.startsWith('/work');
    return pathname === path;
  };

  return (
    <header className="sticky top-0 z-40 no-print bg-[#F6F5F1]/92 backdrop-blur-md border-b border-[#DFDDD6]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#15191D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E63D6] rounded-sm"
        >
          Bright Cheteni
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5A6067]"
        >
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className={`transition-colors whitespace-nowrap shrink-0 py-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E63D6] rounded-sm ${
                  active
                    ? 'text-[#15191D] font-semibold underline decoration-[#2E63D6] decoration-2'
                    : 'hover:text-[#15191D] hover:underline decoration-[#C8C6BE]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6] ${
              pathname === '/contact'
                ? 'bg-[#2E63D6] text-white'
                : 'bg-[#15191D] hover:bg-[#2E63D6] text-white'
            }`}
          >
            Let’s talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#15191D] rounded-lg border border-[#DFDDD6] bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFDDD6] bg-white px-6 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isRouteActive(link.path);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(link.path);
                  }}
                  className={`py-2.5 text-sm border-b border-[#F1EFE9] last:border-b-0 ${
                    active
                      ? 'font-semibold text-[#2E63D6]'
                      : 'font-medium text-[#373B40] hover:text-[#2E63D6]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/notes"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate('/notes');
              }}
              className="py-2.5 text-sm font-medium text-[#373B40] hover:text-[#2E63D6]"
            >
              Field Notes
            </a>
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/contact');
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors min-h-[44px] cursor-pointer"
            >
              Let’s talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
