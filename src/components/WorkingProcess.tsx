import React, { useState } from 'react';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';

export const WorkingProcess: React.FC = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState<number>(1);
  const steps = t.process.steps;
  const current = steps.find((item) => item.step === activeStep) ?? steps[0];

  return (
    <section
      id="process"
      className="border-b border-slate-800/60 bg-[#0A0F1A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-2.5">
            {t.process.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-white">
            {t.process.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
            {t.process.description}
          </p>
        </div>

        {/* Interactive Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((item) => {
            const isActive = item.step === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                aria-pressed={isActive}
                className={`rounded-xl border p-5 text-left cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'border-[#2583FF] bg-[#122038]'
                    : 'border-slate-800/80 bg-[#111827] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isActive ? 'text-[#00D4FF]' : 'text-slate-500'
                    }`}
                  >
                    {formatTemplate(t.process.stepPrefix, { num: item.number })}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? 'bg-[#00D4FF]' : 'bg-slate-700'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Bar */}
        <div className="mt-6 rounded-xl border border-slate-800/80 bg-[#111827] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#00D4FF] mb-1">
              {formatTemplate(t.process.detailPrefix, {
                num: current.number,
                title: current.title,
              })}
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">
              {current.detail}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {current.step} / {steps.length}
          </span>
        </div>
      </div>
    </section>
  );
};
