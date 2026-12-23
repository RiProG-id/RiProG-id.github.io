import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.langSwitcher.ariaLabel}
      className="inline-flex shrink-0 items-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-recessed)] p-0.5"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        title={t.langSwitcher.switchToEnTitle}
        className={`inline-flex min-h-[40px] min-w-[46px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] px-2.5 font-mono text-xs font-semibold tracking-[0.06em] transition-[background-color,color,box-shadow] duration-150 sm:min-h-[34px] sm:min-w-[44px] ${
          language === 'en'
            ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-xs)]'
            : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
        }`}
      >
        {t.langSwitcher.enLabel}
      </button>
      <button
        type="button"
        onClick={() => setLanguage('id')}
        aria-pressed={language === 'id'}
        title={t.langSwitcher.switchToIdTitle}
        className={`inline-flex min-h-[40px] min-w-[46px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] px-2.5 font-mono text-xs font-semibold tracking-[0.06em] transition-[background-color,color,box-shadow] duration-150 sm:min-h-[34px] sm:min-w-[44px] ${
          language === 'id'
            ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-xs)]'
            : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
        }`}
      >
        {t.langSwitcher.idLabel}
      </button>
    </div>
  );
};

export default LanguageSwitcher;
