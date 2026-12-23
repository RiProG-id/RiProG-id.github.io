import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const links: Array<{ id: PageId; label: string }> = [
    { id: 'about', label: t.nav.about },
    { id: 'info', label: t.nav.info },
    { id: 'guide', label: t.nav.guide },
    { id: 'faq', label: t.nav.faq },
    { id: 'terms', label: t.nav.terms },
  ];

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="lab-shell py-8 sm:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <p className="font-sans text-sm font-bold tracking-[-0.01em] text-[var(--color-ink)]">
              {t.footer.copyright}
            </p>
            <p className="text-sm text-[var(--color-ink-secondary)]">
              {t.footer.subtitle}{' '}
              <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                {t.footer.tagline}
              </span>
            </p>
            <p className="font-mono text-xs text-[var(--color-ink-muted)]">{t.footer.remoteInfo}</p>
          </div>

          <nav
            aria-label={t.footer.navAriaLabel}
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap text-sm font-medium text-[var(--color-ink-muted)] transition-colors duration-150 hover:text-[var(--color-accent)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-6 max-w-[72ch] border-t border-[var(--color-border-subtle)] pt-5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
          {t.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
