import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

interface FloatingActionsProps {
  selectedCount: number;
  totalLabel: string;
  onRequestService: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  selectedCount,
  totalLabel,
  onRequestService,
}) => {
  const { t } = useLanguage();

  const quickWaUrl = `https://wa.me/${CONTACT.whatsappIntl}?text=${encodeURIComponent(
    t.floating.quickWaMessage
  )}`;

  return (
    <>
      {/* Floating WhatsApp button for tablet & desktop */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.whatsappAria}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-12 items-center gap-2 rounded-full bg-[#2583FF] px-4 text-sm font-semibold text-white shadow-lg shadow-[#2583FF]/25 hover:bg-[#3B93FF] hover:-translate-y-0.5 transition-all"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="whitespace-nowrap">{t.floating.whatsappLabel}</span>
      </a>

      {/* Compact mobile floating bottom CTA bar (48px tall; total sticky with 56px navbar stays <=15% of mobile viewport) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-800 bg-[#080B12]/95 backdrop-blur-md px-3 py-2">
        <div className="flex items-center gap-2">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.floating.whatsappAriaMobile}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#111827] text-[#00D4FF]"
          >
            <MessageCircle className="h-4.5 w-4.5" />
          </a>
          <button
            type="button"
            onClick={onRequestService}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-4 text-xs font-semibold tracking-wide text-white uppercase active:scale-[0.99] transition-transform tabular-nums"
          >
            <span>
              {selectedCount > 0
                ? `${t.floating.requestService} (${selectedCount} · ${totalLabel})`
                : t.floating.requestService}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
};
