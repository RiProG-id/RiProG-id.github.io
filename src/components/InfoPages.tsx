import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { BENCH_IMAGE_PATH } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { PageId } from '../types';

interface InfoPagesProps {
  page: Exclude<PageId, 'home'>;
  onStartConsultation: () => void;
}

export const InfoPages: React.FC<InfoPagesProps> = ({ page, onStartConsultation }) => {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const renderCtaPanel = () => (
    <section className="lab-panel mt-12 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <p className="max-w-[46ch] text-[15.5px] font-medium leading-relaxed text-[var(--color-ink-secondary)]">
        {t.pages.ctaPrompt}
      </p>
      <button
        type="button"
        onClick={onStartConsultation}
        className="lab-btn-accent h-12 px-6"
      >
        <span>{t.pages.ctaButton}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );

  if (page === 'about') {
    const a = t.pages.about;
    return (
      <div className="lab-workbench-grid flex-1 py-12 sm:py-16">
        <article className="lab-shell-narrow">
          <header className="space-y-4">
            <p className="lab-kicker">{a.kicker}</p>
            <h1 className="lab-heading-page">{a.heading}</h1>
            <p className="max-w-[65ch] text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
              {a.lead}
            </p>
          </header>

          <figure className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-recessed)] sm:aspect-[16/9]">
              {imageError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[var(--color-ink-muted)]">
                  <Monitor className="h-8 w-8 text-[var(--color-accent)]" aria-hidden="true" />
                  <span className="text-sm font-medium">{a.imageFallback}</span>
                </div>
              ) : (
                <img
                  src={BENCH_IMAGE_PATH}
                  alt={a.imageAlt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}

              {!imageError && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1220]/82 via-[#0B1220]/42 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 px-4 py-3 font-mono text-[11.5px] font-medium tracking-[0.05em] uppercase text-white">
                    {a.caption}
                  </figcaption>
                </>
              )}
            </div>
          </figure>

          <section className="mt-12 space-y-5">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
              {a.principlesHeading}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {a.principles.map((item) => (
                <div key={item.number} className="lab-panel flex flex-col gap-2.5 p-5 sm:p-6">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--color-accent)]">
                    {item.number}
                  </span>
                  <h3 className="text-base font-bold text-[var(--color-ink)]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {renderCtaPanel()}
        </article>
      </div>
    );
  }

  if (page === 'info') {
    const info = t.pages.info;
    return (
      <div className="lab-workbench-grid flex-1 py-12 sm:py-16">
        <article className="lab-shell-narrow">
          <header className="space-y-4">
            <p className="lab-kicker">{info.kicker}</p>
            <h1 className="lab-heading-page">{info.heading}</h1>
            <p className="max-w-[65ch] text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
              {info.lead}
            </p>
          </header>

          <p className="lab-panel mt-6 max-w-[65ch] px-5 py-4 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {info.noteNoCatalog}
          </p>

          <section className="mt-10 space-y-5">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
              {info.domainsHeading}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {info.domains.map((domain, idx) => (
                <div key={domain.title} className="lab-panel flex flex-col gap-2.5 p-5 sm:p-6">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--color-accent)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold text-[var(--color-ink)]">{domain.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {domain.summary}
                  </p>
                  <p className="mt-auto pt-2 font-mono text-xs leading-relaxed text-[var(--color-ink-muted)]">
                    {domain.examples}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 space-y-5">
            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                {info.processHeading}
              </h2>
              <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {info.processLead}
              </p>
            </div>
            <ol className="divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]">
              {info.steps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[56px_1fr] sm:gap-4 sm:p-6"
                >
                  <span className="font-mono text-sm font-semibold tabular-nums text-[var(--color-accent)]">
                    {step.number}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[var(--color-ink)]">{step.title}</h3>
                    <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {step.description}
                    </p>
                    <p className="font-mono text-xs text-[var(--color-ink-muted)]">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {renderCtaPanel()}
        </article>
      </div>
    );
  }

  if (page === 'guide') {
    const g = t.pages.guide;
    return (
      <div className="lab-workbench-grid flex-1 py-12 sm:py-16">
        <article className="lab-shell-narrow">
          <header className="space-y-4">
            <p className="lab-kicker">{g.kicker}</p>
            <h1 className="lab-heading-page">{g.heading}</h1>
            <p className="max-w-[65ch] text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
              {g.lead}
            </p>
          </header>

          <ol className="mt-10 divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]">
            {g.steps.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[56px_1fr] sm:gap-4 sm:p-6"
              >
                <span className="font-mono text-sm font-semibold tabular-nums text-[var(--color-accent)]">
                  {step.number}
                </span>
                <div className="space-y-1.5">
                  <h2 className="text-base font-bold text-[var(--color-ink)]">{step.title}</h2>
                  <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <section className="lab-panel mt-8 p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[var(--color-ink)]">{g.safetyHeading}</h2>
            </div>
            <ul className="mt-4 space-y-2.5">
              {g.safetyItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {renderCtaPanel()}
        </article>
      </div>
    );
  }

  if (page === 'faq') {
    const f = t.pages.faq;
    return (
      <div className="lab-workbench-grid flex-1 py-12 sm:py-16">
        <article className="lab-shell-narrow">
          <header className="space-y-4">
            <p className="lab-kicker">{f.kicker}</p>
            <h1 className="lab-heading-page">{f.heading}</h1>
            <p className="max-w-[65ch] text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
              {f.lead}
            </p>
          </header>

          <div className="mt-10 divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]">
            {f.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const triggerId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[var(--color-canvas)] sm:px-6"
                  >
                    <span className="text-[15px] font-semibold leading-snug text-[var(--color-ink)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--color-accent)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="anim-message px-5 pb-5 sm:px-6 sm:pb-6"
                    >
                      <p className="max-w-[65ch] text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {renderCtaPanel()}
        </article>
      </div>
    );
  }

  // page === 'terms'
  const terms = t.pages.terms;
  return (
    <div className="lab-workbench-grid flex-1 py-12 sm:py-16">
      <article className="lab-shell-narrow">
        <header className="space-y-4">
          <p className="lab-kicker">{terms.kicker}</p>
          <h1 className="lab-heading-page">{terms.heading}</h1>
          <p className="max-w-[65ch] text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
            {terms.lead}
          </p>
        </header>

        <div className="mt-10 divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-xs)]">
          {terms.sections.map((section) => (
            <section key={section.title} className="space-y-2 p-5 sm:p-6">
              <h2 className="text-base font-bold text-[var(--color-ink)]">{section.title}</h2>
              <p className="max-w-[65ch] text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {renderCtaPanel()}
      </article>
    </div>
  );
};

export default InfoPages;
