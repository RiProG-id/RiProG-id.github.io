import React, { useState } from 'react';
import { MonitorSmartphone } from 'lucide-react';
import { BENCH_IMAGE_PATH, WHY_CHOOSE_ITEMS } from '../data/services';

export const WhyChoose: React.FC = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="why-us"
      className="border-b border-slate-800/60 bg-[#080B12] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Heading + Remote bench photograph */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-2.5">
                Why Choose HK-Z LAB
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Pendekatan Laboratorium untuk Modifikasi Android Anda
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                Setiap perangkat ditangani secara terukur dengan pemeriksaan
                awal, estimasi terbuka, dan eksekusi remote yang dapat Anda
                pantau langsung.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#111827] aspect-[16/9]">
              {!imageFailed ? (
                <img
                  src={BENCH_IMAGE_PATH}
                  alt="Remote Android modification workstation with dark laptop and connected smartphone"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0D1320] to-[#111827] p-6 text-center">
                  <MonitorSmartphone className="h-9 w-9 text-[#2583FF]/80" />
                  <span className="text-xs text-slate-400">
                    AnyDesk &amp; RustDesk Remote Session
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/85 to-transparent p-4">
                <p className="font-mono text-[11px] text-slate-300">
                  Direct Remote Session · Transparent Workflow
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial numbered list separated by hairlines */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ul className="divide-y divide-slate-800/80 border-y border-slate-800/80">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li
                  key={item.number}
                  className="py-5 sm:py-6 flex items-start gap-5 sm:gap-7 group"
                >
                  <span className="font-mono text-sm font-semibold text-[#00D4FF] tabular-nums pt-0.5 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#00D4FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
