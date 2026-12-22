import React, { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/services';

interface HeroProps {
  onExploreServices: () => void;
  onRequestService: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreServices,
  onRequestService,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/60 lab-grid-bg"
    >
      <div
        className="pointer-events-none absolute inset-0 lab-glow-top"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Brand proposition & primary CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#00D4FF] mb-4">
                HK-Z LAB · Android Modification &amp; Repair
              </p>

              <h1
                className="font-bold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                  textWrap: 'balance',
                }}
              >
                Unlock Your Android&apos;s Full Potential.
              </h1>

              <p className="mt-5 text-lg font-medium text-slate-200 tracking-wide">
                Modify. Optimize. Restore.
              </p>

              <p className="mt-3 max-w-xl text-[15px] sm:text-base leading-relaxed text-slate-400">
                Advanced Android Solutions. Professional Remote Service untuk Root,
                Unlock Bootloader, Flashing Firmware, Custom ROM, dan pemulihan
                software melalui AnyDesk atau RustDesk.
              </p>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onRequestService}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3B93FF] active:scale-[0.98] transition-all"
                >
                  Request Service
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-700/90 bg-[#111827]/70 px-6 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 cursor-pointer hover:border-[#2583FF]/60 hover:bg-[#111827] transition-all"
                >
                  Explore Services
                </button>
              </div>
            </div>

            {/* Clean unboxed metadata strip (no pills, no pulsing dots) */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-[13px] text-slate-300">
              <span>Remote Service Available</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>Free Initial Diagnosis</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>Professional Assistance</span>
            </div>
          </div>

          {/* Right column: Hardware laboratory photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#111827] min-h-[280px] sm:min-h-[340px] lg:min-h-full">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Macro studio view of a modern Android smartphone motherboard and precision tools at HK-Z LAB"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full w-full aspect-[4/3] lg:aspect-auto flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0D1320] via-[#111827] to-[#080B12] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[#2583FF]/80" />
                  <p className="font-mono text-xs text-slate-400">
                    HK-Z LAB Hardware &amp; Software Diagnostics
                  </p>
                </div>
              )}

              {/* Subtle bottom scrim with quiet technical caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/45 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="font-mono text-[#00D4FF]">
                    AnyDesk · RustDesk
                  </span>
                  <span className="text-slate-300">
                    Remote Software Laboratory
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
