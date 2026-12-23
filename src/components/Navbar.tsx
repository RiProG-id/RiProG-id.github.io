import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageId } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { label: string; page: Exclude<PageId, 'home'> }[] = [
    { label: t.nav.about, page: 'about' },
    { label: t.nav.info, page: 'info' },
    { label: t.nav.guide, page: 'guide' },
    { label: t.nav.faq, page: 'faq' },
    { label: t.nav.terms, page: 'terms' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080B12]/92 backdrop-blur-md border-b border-slate-800/80'
          : 'bg-[#080B12]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-[#00D4FF] transition-colors"
        >
          HK-Z LAB
        </button>

        {/* Zone 2: Separate info page tabs */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleLinkClick(link.page)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-[#2583FF] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + mobile drawer trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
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
          <nav
            aria-label={t.nav.ariaLabel}
            className="mx-auto flex max-w-6xl flex-col px-4 py-3 gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleLinkClick(link.page)}
                  className={`flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#122038] text-white'
                      : 'text-slate-200 hover:bg-[#111827] hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            <div className="pt-2 mt-1 border-t border-slate-800/80 sm:hidden">
              <LanguageSwitcher compact />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
