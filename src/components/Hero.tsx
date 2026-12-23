import React, { useState } from 'react';
import { ArrowDown, Cpu } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  chatSlot: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({ chatSlot }) => {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const handleJumpToWorkbench = () => {
    const el = document.getElementById('assistant-workbench');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="lab-workbench-grid flex-1 py-7 sm:py-9 lg:py-10">
      <div className="lab-shell">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 xl:gap-10">
          {/* Left Rail — Editorial Specification & Studio Photography */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-5">
            <div className="space-y-4">
              <p className="lab-kicker">{t.hero.kicker}</p>
              <h1 className="lab-heading-display">{t.hero.headline}</h1>
              <p className="font-mono text-xs font-medium tracking-[0.06em] uppercase text-[var(--color-ink-muted)]">
                {t.hero.tagline}
              </p>
              <p className="max-w-[46ch] text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {t.hero.description}
              </p>

              {/* Mobile Jump Action (keeps embedded workbench effortless to reach) */}
              <div className="pt-1 lg:hidden">
                <button
                  type="button"
                  onClick={handleJumpToWorkbench}
                  className="lab-btn-primary h-12 w-full px-5 sm:w-auto"
                >
                  <span>{t.ui.jumpToAssistant}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Studio Photograph — Clinical Hardware Framing */}
            <figure className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-recessed)]">
                {imageError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[var(--color-ink-muted)]">
                    <Cpu className="h-8 w-8 text-[var(--color-accent)]" aria-hidden="true" />
                    <span className="text-sm font-medium">{t.hero.imageFallback}</span>
                  </div>
                ) : (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt={t.hero.imageAlt}
                    loading="eager"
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
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 font-mono text-[11px] font-medium tracking-[0.06em] uppercase text-white">
                      <span className="truncate">{t.hero.captionLeft}</span>
                      <span className="shrink-0 whitespace-nowrap text-white/90">
                        {t.hero.captionRight}
                      </span>
                    </figcaption>
                  </>
                )}
              </div>
            </figure>

            {/* Unboxed 3-Step Clinical Workflow */}
            <div className="space-y-3 border-t border-[var(--color-border)] pt-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--color-ink-subtle)]">
                {t.ui.workflowLabel}
              </p>
              <ol className="space-y-2.5">
                {t.ui.workflowSteps.map((step) => (
                  <li key={step.index} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--color-accent)]">
                      {step.index}
                    </span>
                    <span className="text-sm font-medium leading-snug text-[var(--color-ink-secondary)]">
                      {step.title}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Zero-Pill Metadata Strip */}
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-2 font-mono text-[11.5px] font-medium text-[var(--color-ink-muted)]">
                <span>{t.hero.meta1}</span>
                <span aria-hidden="true" className="text-[var(--color-border-strong)]">
                  ·
                </span>
                <span>{t.hero.meta2}</span>
                <span aria-hidden="true" className="text-[var(--color-border-strong)]">
                  ·
                </span>
                <span>{t.hero.meta3}</span>
              </p>
            </div>
          </div>

          {/* Right Rail — Embedded Consultation Workbench */}
          <div className="flex flex-col lg:col-span-7">{chatSlot}</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
