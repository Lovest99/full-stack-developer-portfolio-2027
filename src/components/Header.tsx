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
    <header className="sticky top-0 z-40 no-print bg-[#090C11]/92 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] rounded-sm"
        >
          Bright Cheteni
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400"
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
                className={`transition-colors whitespace-nowrap shrink-0 py-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] rounded-sm ${
                  active
                    ? 'text-white font-semibold underline decoration-[#38BDF8] decoration-2'
                    : 'hover:text-white hover:underline decoration-slate-600'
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
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
              pathname === '/contact'
                ? 'bg-[#38BDF8] text-[#090C11]'
                : 'bg-[#2563EB] hover:bg-[#3B82F6] text-white'
            }`}
          >
            Let’s talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white rounded-lg border border-slate-700 bg-[#111620] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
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
        <div className="md:hidden border-t border-slate-800 bg-[#0D1117] px-6 py-4 space-y-2">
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
                  className={`py-2.5 text-sm border-b border-slate-800/80 last:border-b-0 ${
                    active
                      ? 'font-semibold text-[#38BDF8]'
                      : 'font-medium text-slate-300 hover:text-white'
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
              className="py-2.5 text-sm font-medium text-slate-300 hover:text-white"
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
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors min-h-[44px] cursor-pointer"
            >
              Let’s talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
