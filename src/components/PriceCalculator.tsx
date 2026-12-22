import React from 'react';
import { Trash2, Info } from 'lucide-react';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedServiceEntry,
  getLocalizedServicePriceLabel,
} from '../utils/orderUtils';
import { PriceCalculationResult } from '../types';

interface PriceCalculatorProps {
  calculation: PriceCalculationResult;
  additionalNotes: string;
  onRemoveService: (serviceId: string) => void;
  onClearAll?: () => void;
  compact?: boolean;
}

export const PriceCalculator: React.FC<PriceCalculatorProps> = ({
  calculation,
  additionalNotes,
  onRemoveService,
  onClearAll,
  compact = false,
}) => {
  const { t } = useLanguage();

  return (
    <aside
      aria-label={t.priceCalc.ariaLabel}
      className={`rounded-2xl border border-slate-800/80 bg-[#111827] ${
        compact ? 'p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
        <div>
          <h3 className="text-sm font-semibold text-white">
            {t.priceCalc.heading}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {t.priceCalc.subtitle}
          </p>
        </div>

        {calculation.selectedServices.length > 0 && onClearAll && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-slate-400 hover:text-white cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            {t.priceCalc.reset}
          </button>
        )}
      </div>

      {/* Selected Services List */}
      <div className="py-4">
        <p className="text-xs font-medium text-slate-400 mb-3">
          {formatTemplate(t.priceCalc.selectedServices, {
            count: calculation.selectedServices.length,
          })}
        </p>

        {calculation.selectedServices.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-800 bg-[#0B111E] px-4 py-5 text-center text-xs text-slate-400">
            {t.priceCalc.emptyState}
          </p>
        ) : (
          <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {calculation.selectedServices.map((service) => {
              const localized = getLocalizedServiceEntry(service, t);
              const priceLabel = getLocalizedServicePriceLabel(service, t);
              return (
                <li
                  key={service.id}
                  className="flex items-start justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="text-slate-200 font-medium leading-snug truncate">
                      {localized.name}
                    </p>
                    <p className="font-mono text-xs text-[#00D4FF] tabular-nums mt-0.5">
                      {priceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveService(service.id)}
                    aria-label={formatTemplate(t.priceCalc.removeAria, {
                      name: localized.name,
                    })}
                    className="mt-0.5 p-1.5 rounded-md text-slate-500 hover:text-slate-200 hover:bg-slate-800/70 cursor-pointer shrink-0 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Totals */}
      <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm text-slate-300">
            {t.priceCalc.estimatedTotal}
          </span>
          <span className="font-mono text-xl font-bold text-white tabular-nums">
            {calculation.totalLabel}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 text-xs">
          <span className="text-slate-400 shrink-0">
            {t.priceCalc.priceStatus}
          </span>
          <span
            className={`text-right ${
              calculation.requiresAdminConfirmation
                ? 'text-amber-300'
                : calculation.hasFreeOnly
                  ? 'text-[#00D4FF]'
                  : 'text-slate-300'
            }`}
          >
            {calculation.statusLabel}
          </span>
        </div>

        {additionalNotes.trim() && (
          <div className="pt-2 border-t border-slate-800/60">
            <p className="text-xs text-slate-400 mb-1">
              {t.priceCalc.additionalNotes}
            </p>
            <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
              {additionalNotes}
            </p>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#0B111E] border border-slate-800/80 p-3.5">
        <Info className="h-4 w-4 text-[#2583FF] shrink-0 mt-0.5" />
        <p className="text-[11.5px] leading-relaxed text-slate-400">
          {t.priceCalc.disclaimer}
        </p>
      </div>
    </aside>
  );
};
