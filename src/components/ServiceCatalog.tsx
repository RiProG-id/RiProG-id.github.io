import React, { useState } from 'react';
import {
  Check,
  Cpu,
  HardDriveDownload,
  Layers,
  Minus,
  Plus,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import {
  getLocalizedServiceEntry,
  getLocalizedServicePriceLabel,
} from '../utils/orderUtils';
import { PriceCalculationResult, ServiceCategoryId } from '../types';

interface ServiceCatalogProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onProceedToRequest: () => void;
  priceCalc: PriceCalculationResult;
}

const CATEGORY_ICON_MAP: Record<ServiceCategoryId, React.ElementType> = {
  'root-modification': Cpu,
  'ubl-flashing': HardDriveDownload,
  'custom-rom': Layers,
  troubleshooting: Wrench,
};

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({
  selectedServiceIds,
  onToggleService,
  onProceedToRequest,
  priceCalc,
}) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategoryId>('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.categoryId === activeCategory);

  const activeCategoryMeta =
    activeCategory === 'all'
      ? null
      : t.catalog.categories[activeCategory] ??
        SERVICE_CATEGORIES.find((cat) => cat.id === activeCategory) ??
        null;

  return (
    <section
      id="services"
      className="relative border-b border-slate-800/60 bg-[#080B12] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-2.5">
              {t.catalog.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-white">
              {t.catalog.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
              {t.catalog.description}
            </p>
          </div>

          {selectedServiceIds.length > 0 && (
            <button
              type="button"
              onClick={onProceedToRequest}
              className="inline-flex h-11 items-center justify-center gap-2 self-start md:self-auto rounded-lg bg-[#2583FF] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3B93FF] transition-colors tabular-nums"
            >
              <span>
                {formatTemplate(t.catalog.continueBtn, {
                  count: selectedServiceIds.length,
                  total: priceCalc.totalLabel,
                })}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.catalog.filterAriaLabel}
          className="mb-8 flex items-center gap-1.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeCategory === 'all'
                ? 'bg-[#2583FF] text-white'
                : 'bg-[#111827] text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
            }`}
          >
            {formatTemplate(t.catalog.allServices, { count: SERVICES.length })}
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const count = SERVICES.filter((s) => s.categoryId === category.id).length;
            const isActive = activeCategory === category.id;
            const catMeta = t.catalog.categories[category.id] ?? category;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#2583FF] text-white'
                    : 'bg-[#111827] text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                {catMeta.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <p className="mb-6 text-sm text-slate-400">
            <span className="font-semibold text-slate-200">
              {activeCategoryMeta.label}:
            </span>{' '}
            {activeCategoryMeta.description}
          </p>
        )}

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            const category =
              t.catalog.categories[service.categoryId] ??
              SERVICE_CATEGORIES.find((c) => c.id === service.categoryId);
            const localized = getLocalizedServiceEntry(service, t);
            const priceLabel = getLocalizedServicePriceLabel(service, t);
            const CategoryIcon = CATEGORY_ICON_MAP[service.categoryId];

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'bg-[#121E33] border border-[#2583FF]'
                    : 'bg-[#111827] border border-slate-800/80 hover:border-[#2583FF]/45'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="text-xs text-slate-400 flex items-center gap-2">
                      <CategoryIcon
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#00D4FF]' : 'text-[#2583FF]'
                        }`}
                      />
                      <span>{category?.label}</span>
                    </span>

                    <span
                      className={`font-mono text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                        service.priceType === 'free'
                          ? 'text-[#00D4FF]'
                          : 'text-white'
                      }`}
                    >
                      {priceLabel}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-[17px] font-semibold text-white tracking-tight">
                    {localized.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {localized.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isSelected ? 'text-[#00D4FF]' : 'text-slate-400'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                      <span className="truncate">
                        {isSelected ? t.catalog.selected : t.catalog.notSelected}
                      </span>
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {t.catalog.priceTypes[service.priceType]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'border border-rose-500/45 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20 hover:text-white'
                        : 'bg-[#2583FF] text-white hover:bg-[#3B93FF]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Minus className="h-3.5 w-3.5" />
                        {t.catalog.removeService}
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        {t.catalog.addService}
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
