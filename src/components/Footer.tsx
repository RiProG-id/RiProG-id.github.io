import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const links: { label: string; page: Exclude<PageId, 'home'> }[] = [
    { label: t.nav.about, page: 'about' },
    { label: t.nav.info, page: 'info' },
    { label: t.nav.guide, page: 'guide' },
    { label: t.nav.faq, page: 'faq' },
    { label: t.nav.terms, page: 'terms' },
  ];

  return (
    <footer className="border-t border-slate-800/70 bg-[#080B12] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-slate-800/70">
          <div className="space-y-1">
            <p className="text-sm font-bold tracking-tight text-white">
              {t.footer.copyright}
            </p>
            <p className="text-xs text-slate-400">
              {t.footer.subtitle} · {t.footer.tagline}
            </p>
            <p className="text-xs text-slate-500">{t.footer.remoteInfo}</p>
          </div>

          <nav
            aria-label={t.footer.navAriaLabel}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400"
          >
            {links.map((link) => (
              <button
                key={link.page}
                type="button"
                onClick={() => onNavigate(link.page)}
                className="hover:text-white cursor-pointer transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <p className="pt-5 text-xs leading-relaxed text-slate-500 max-w-3xl">
          {t.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
};
