import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#080B12] pb-20 md:pb-12 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div className="space-y-1.5">
            <p className="text-base font-bold tracking-tight text-white">
              {t.footer.copyright}
            </p>
            <p className="text-sm text-slate-400">{t.footer.subtitle}</p>
            <p className="text-sm text-slate-300 font-medium">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-slate-500 pt-1">{t.footer.remoteInfo}</p>
          </div>

          <nav
            aria-label={t.footer.navAriaLabel}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {t.nav.services}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('request')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {t.nav.request}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('process')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {t.nav.process}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {t.nav.faq}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {t.nav.contact}
            </button>
          </nav>
        </div>

        <p className="pt-6 text-xs leading-relaxed text-slate-500 max-w-3xl">
          {t.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
};
