import React from 'react';
import { ArrowRight, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { CONTACT } from '../data/services';

interface ContactProps {
  onRequestService: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onRequestService }) => {
  const directWaUrl = `https://wa.me/${CONTACT.whatsappIntl}?text=${encodeURIComponent(
    'Halo HK-Z Lab! Saya ingin berkonsultasi mengenai layanan Android Modification & Repair.'
  )}`;

  return (
    <section
      id="contact"
      className="border-b border-slate-800/60 bg-[#0A0F1A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800/80 bg-[#111827] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-3">
                {CONTACT.brand} · {CONTACT.subtitle}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                {CONTACT.tagline}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-400">
                Hubungi langsung admin HK-Z LAB untuk konsultasi dan diagnosis
                awal gratis, atau isi formulir permintaan layanan agar estimasi
                lebih cepat disiapkan.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-800/80">
                <div>
                  <p className="text-xs text-slate-400 mb-1">WhatsApp</p>
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-base font-semibold text-white hover:text-[#00D4FF] transition-colors tabular-nums"
                  >
                    {CONTACT.whatsappLocal}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Telegram</p>
                  <a
                    href={CONTACT.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-base font-semibold text-white hover:text-[#00D4FF] transition-colors"
                  >
                    {CONTACT.telegramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={onRequestService}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-6 text-sm font-semibold text-white hover:bg-[#3B93FF] cursor-pointer transition-colors"
              >
                Request Service
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#0B111E] px-6 text-sm font-semibold text-slate-100 hover:border-[#2583FF] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#00D4FF]" />
                Chat WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>

              <a
                href={CONTACT.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#0B111E] px-6 text-sm font-semibold text-slate-100 hover:border-[#00D4FF]/60 hover:text-[#00D4FF] transition-colors"
              >
                <Send className="h-4 w-4 text-[#00D4FF]" />
                Telegram Contact
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
