import React, { useState } from 'react';
import { WORKING_PROCESS_STEPS } from '../data/services';

export const WorkingProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const current =
    WORKING_PROCESS_STEPS.find((item) => item.step === activeStep) ??
    WORKING_PROCESS_STEPS[0];

  return (
    <section
      id="process"
      className="border-b border-slate-800/60 bg-[#0A0F1A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-2.5">
            Working Process
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-white">
            Alur Pengerjaan Remote yang Terstruktur
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
            Klik setiap tahapan untuk melihat rincian proses dari pengajuan
            hingga verifikasi akhir perangkat Anda.
          </p>
        </div>

        {/* Interactive Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKING_PROCESS_STEPS.map((item) => {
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
                    Step {item.number}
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
              Tahap {current.number} · {current.title}
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">
              {current.detail}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {current.step} / {WORKING_PROCESS_STEPS.length}
          </span>
        </div>
      </div>
    </section>
  );
};
