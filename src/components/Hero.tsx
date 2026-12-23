import React, { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onStartConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartConsultation }) => {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden lab-grid-bg min-h-[calc(100svh-4rem)] flex items-center"
    >
      <div
        className="pointer-events-none absolute inset-0 lab-glow-top"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Minimal brand identity & single primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="my-auto">
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D4FF] mb-5">
                {t.hero.kicker}
              </p>

              <h1
                className="font-bold tracking-tight text-white leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-5 text-lg font-medium text-slate-200 tracking-wide">
                {t.hero.tagline}
              </p>

              <p className="mt-3.5 max-w-lg text-[15px] sm:text-base leading-relaxed text-slate-400">
                {t.hero.description}
              </p>

              {/* Single primary CTA */}
              <div className="mt-9">
                <button
                  type="button"
                  onClick={onStartConsultation}
                  className="inline-flex h-12 sm:h-[52px] items-center justify-center gap-2.5 rounded-lg bg-[#2583FF] px-7 text-sm sm:text-[15px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3B93FF] active:scale-[0.98] transition-all"
                >
                  <span>{t.hero.startCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quiet unboxed metadata line */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-[13px] text-slate-400">
              <span>{t.hero.meta1}</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>{t.hero.meta2}</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>{t.hero.meta3}</span>
            </div>
          </div>

          {/* Right column: Hardware laboratory photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#111827] min-h-[260px] sm:min-h-[340px] lg:min-h-[440px]">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt={t.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full w-full aspect-[4/3] lg:aspect-auto flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0D1320] via-[#111827] to-[#080B12] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[#2583FF]/80" />
                  <p className="font-mono text-xs text-slate-400">
                    {t.hero.imageFallback}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/45 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="font-mono text-[#00D4FF]">
                    {t.hero.captionLeft}
                  </span>
                  <span className="text-slate-300">
                    {t.hero.captionRight}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
