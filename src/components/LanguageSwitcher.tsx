import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
}) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.langSwitcher.ariaLabel}
      className={`inline-flex items-center rounded-lg border border-slate-700/80 bg-[#0B111E] p-0.5 shrink-0 ${
        compact ? 'w-full' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        title={t.langSwitcher.switchToEnTitle}
        className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
          compact ? 'h-9 flex-1' : 'h-8'
        } ${
          language === 'en'
            ? 'bg-[#2583FF] text-white'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
        }`}
      >
        <span aria-hidden="true" className="text-sm leading-none">
          🇬🇧
        </span>
        <span className="font-mono text-[11px] tracking-wide">
          {t.langSwitcher.enLabel}
        </span>
      </button>

      <button
        type="button"
        onClick={() => setLanguage('id')}
        aria-pressed={language === 'id'}
        title={t.langSwitcher.switchToIdTitle}
        className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
          compact ? 'h-9 flex-1' : 'h-8'
        } ${
          language === 'id'
            ? 'bg-[#2583FF] text-white'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
        }`}
      >
        <span aria-hidden="true" className="text-sm leading-none">
          🇮🇩
        </span>
        <span className="font-mono text-[11px] tracking-wide">
          {t.langSwitcher.idLabel}
        </span>
      </button>
    </div>
  );
};
