import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Monitor,
  ShieldAlert,
} from 'lucide-react';
import { BENCH_IMAGE_PATH } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { PageId } from '../types';

interface InfoPagesProps {
  page: Exclude<PageId, 'home'>;
  onBackHome: () => void;
  onStartConsultation: () => void;
}

export const InfoPages: React.FC<InfoPagesProps> = ({
  page,
  onBackHome,
  onStartConsultation,
}) => {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      {/* Return link */}
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.nav.backHome}</span>
      </button>

      {page === 'about' && (
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-3">
                {t.pages.about.kicker}
              </p>
              <h1
                className="font-bold tracking-tight text-white leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                {t.pages.about.heading}
              </h1>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-400">
                {t.pages.about.lead}
              </p>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#111827] min-h-[240px]">
                {!imageFailed ? (
                  <img
                    src={BENCH_IMAGE_PATH}
                    alt={t.pages.about.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0D1320] via-[#111827] to-[#080B12] p-8 text-center">
                    <Monitor className="h-10 w-10 text-[#2583FF]/80" />
                    <p className="font-mono text-xs text-slate-400">
                      {t.pages.about.imageFallback}
                    </p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/40 to-transparent p-5">
                  <p className="text-xs text-slate-200">{t.pages.about.caption}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
              {t.pages.about.principlesHeading}
            </h2>
            <div className="divide-y divide-slate-800/70">
              {t.pages.about.principles.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#00D4FF] tabular-nums">
                      {item.number}.
                    </span>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="md:col-span-8 text-sm sm:text-[15px] leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {page === 'info' && (
        <div className="space-y-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-3">
              {t.pages.info.kicker}
            </p>
            <h1
              className="font-bold tracking-tight text-white leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {t.pages.info.heading}
            </h1>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-400">
              {t.pages.info.lead}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 border-t border-slate-800/80 pt-4">
              {t.pages.info.noteNoCatalog}
            </p>
          </div>

          <div className="space-y-5">
            <h2 className="text-xl font-bold text-white">
              {t.pages.info.domainsHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.pages.info.domains.map((domain) => (
                <article
                  key={domain.title}
                  className="rounded-xl border border-slate-800/80 bg-[#111827] p-5 sm:p-6 space-y-2.5"
                >
                  <h3 className="text-base font-semibold text-white">
                    {domain.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {domain.summary}
                  </p>
                  <p className="text-xs text-slate-500 pt-1">
                    {domain.examples}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">
                {t.pages.info.processHeading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                {t.pages.info.processLead}
              </p>
            </div>

            <div className="divide-y divide-slate-800/70">
              {t.pages.info.steps.map((step) => (
                <div
                  key={step.number}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-4"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#00D4FF] tabular-nums">
                      {step.number}.
                    </span>
                    <h3 className="text-[15px] font-semibold text-white">
                      {step.title}
                    </h3>
                  </div>
                  <div className="md:col-span-8 space-y-1">
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                    <p className="text-xs text-slate-500">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {page === 'guide' && (
        <div className="space-y-10 max-w-3xl">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-3">
              {t.pages.guide.kicker}
            </p>
            <h1
              className="font-bold tracking-tight text-white leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {t.pages.guide.heading}
            </h1>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-400">
              {t.pages.guide.lead}
            </p>
          </div>

          <div className="divide-y divide-slate-800/70 border-t border-b border-slate-800/70">
            {t.pages.guide.steps.map((step) => (
              <div key={step.number} className="py-5 flex items-start gap-4">
                <span className="font-mono text-xs text-[#00D4FF] tabular-nums mt-1 shrink-0">
                  {step.number}.
                </span>
                <div>
                  <h2 className="text-base font-semibold text-white">
                    {step.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-[#111827] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-white">
              <ShieldAlert className="h-4 w-4 text-[#00D4FF]" />
              <h2 className="text-sm font-semibold">
                {t.pages.guide.safetyHeading}
              </h2>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
              {t.pages.guide.safetyItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-slate-500 mt-0.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {page === 'faq' && (
        <div className="space-y-8 max-w-3xl">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-3">
              {t.pages.faq.kicker}
            </p>
            <h1
              className="font-bold tracking-tight text-white leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {t.pages.faq.heading}
            </h1>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-400">
              {t.pages.faq.lead}
            </p>
          </div>

          <div className="divide-y divide-slate-800/80 border-t border-b border-slate-800/80">
            {t.pages.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-slate-100 group-hover:text-white transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00D4FF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-slate-400 pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {page === 'terms' && (
        <div className="space-y-8 max-w-3xl">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-3">
              {t.pages.terms.kicker}
            </p>
            <h1
              className="font-bold tracking-tight text-white leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {t.pages.terms.heading}
            </h1>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-400">
              {t.pages.terms.lead}
            </p>
          </div>

          <div className="divide-y divide-slate-800/70 border-t border-b border-slate-800/70">
            {t.pages.terms.sections.map((section) => (
              <div key={section.title} className="py-5 space-y-2">
                <h2 className="text-base font-semibold text-white">
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-400">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtle single-CTA invitation at bottom of info pages (no WhatsApp/Telegram) */}
      <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm sm:text-base font-medium text-slate-200">
          {t.pages.ctaPrompt}
        </p>
        <button
          type="button"
          onClick={onStartConsultation}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3B93FF] active:scale-[0.98] transition-all"
        >
          <span>{t.pages.ctaButton}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
