import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { PageId } from '../types';
import LanguageSwitcher from './LanguageSwitcher';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: Array<{ id: PageId; label: string }> = [
    { id: 'about', label: t.nav.about },
    { id: 'info', label: t.nav.info },
    { id: 'guide', label: t.nav.guide },
    { id: 'faq', label: t.nav.faq },
    { id: 'terms', label: t.nav.terms },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[var(--color-border)] bg-[var(--color-surface)]/92 backdrop-blur-md'
          : 'border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/90 backdrop-blur-sm'
      }`}
    >
      <div className="lab-shell flex h-14 items-center justify-between gap-4 md:h-16">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[var(--radius-sm)] pr-2 text-[var(--color-ink)] focus-visible:outline-2"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[var(--color-ink)] font-mono text-xs font-semibold tracking-tight text-white"
          >
            H
            <span className="ml-[1px] inline-block h-3.5 w-[2px] rounded-full bg-[var(--color-accent-bright)]" />
          </span>
          <span className="font-sans text-[15px] font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
            {CONTACT.brand}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label={t.nav.ariaLabel} className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`group relative inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-[var(--radius-sm)] px-3 text-[13.5px] transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-[var(--color-ink)]'
                    : 'font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-3 bottom-1 left-3 h-[2px] origin-left rounded-full bg-[var(--color-accent)] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-surface-recessed)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={t.nav.ariaLabel}
          className="anim-message border-t border-[var(--color-border)] bg-[var(--color-surface)] md:hidden"
        >
          <div className="lab-shell flex flex-col py-3">
            {activePage !== 'home' && (
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('home');
                }}
                className="flex min-h-[44px] items-center rounded-[var(--radius-md)] px-3 text-sm font-medium text-[var(--color-ink-muted)] hover:bg-[var(--color-canvas)] hover:text-[var(--color-ink)]"
              >
                {t.nav.backHome}
              </a>
            )}
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-[var(--radius-md)] px-3 text-[15px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--color-surface-tint)] font-semibold text-[var(--color-accent)]'
                      : 'font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
