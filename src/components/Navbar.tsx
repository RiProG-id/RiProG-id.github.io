import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  selectedCount: number;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', target: 'services' },
  { label: 'Request', target: 'request' },
  { label: 'Process', target: 'process' },
  { label: 'FAQ', target: 'faq' },
];

export const Navbar: React.FC<NavbarProps> = ({ selectedCount, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080B12]/90 backdrop-blur-md border-b border-slate-800/80'
          : 'bg-[#080B12]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-[#00D4FF] transition-colors"
        >
          HK-Z LAB
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => handleLinkClick(link.target)}
              className="relative py-1 whitespace-nowrap shrink-0 cursor-pointer text-slate-300 hover:text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#2583FF] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('request')}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#2583FF] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3B93FF] active:scale-[0.98] transition-all tabular-nums"
          >
            {selectedCount > 0 ? `Request Service (${selectedCount})` : 'Request Service'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 hover:bg-slate-900 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800/80 bg-[#080B12]/98 backdrop-blur-lg">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-[#111827] hover:text-white cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-[#111827] hover:text-white cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
