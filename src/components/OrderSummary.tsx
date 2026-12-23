import React, { useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  MessageCircle,
  Plus,
  Send,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import { CONTACT } from '../data/services';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import { OrderFormData, PriceCalculationResult } from '../types';
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  copyTextToClipboard,
  getLocalizedServiceEntry,
  getLocalizedServicePriceLabel,
} from '../utils/orderUtils';

interface OrderSummaryProps {
  formData: OrderFormData;
  calculation: PriceCalculationResult;
  onEdit: (step?: number) => void;
  onRemoveService: (serviceId: string) => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  formData,
  calculation,
  onEdit,
  onRemoveService,
  onNotify,
}) => {
  const { t } = useLanguage();
  const s = t.summary;
  const s3 = t.form.step3;

  const [copied, setCopied] = useState(false);
  const [showRawPreview, setShowRawPreview] = useState(false);

  const formattedMessage = buildOrderMessage(formData, calculation, t);
  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopyForTelegram = async () => {
    const success = await copyTextToClipboard(formattedMessage);
    if (success) {
      setCopied(true);
      onNotify(s.copiedToast, 'success');
      window.setTimeout(() => setCopied(false), 3000);
    } else {
      onNotify(s.copyFailToast, 'error');
    }
  };

  const brandDisplay =
    formData.brand === 'Others'
      ? t.form.step1.othersBrand
      : formData.brand || '-';
  const conditionDisplay =
    s3.conditions[formData.condition] ?? formData.condition;
  const methodDisplay =
    t.form.step4.methods[formData.serviceMethod]?.title ??
    formData.serviceMethod;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-1.5">
            {s.kicker}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {s.heading}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{s.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onEdit(1)}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#0B111E] px-4 text-xs font-semibold text-slate-200 hover:border-[#2583FF] hover:text-white cursor-pointer transition-colors whitespace-nowrap shrink-0"
        >
          <Edit3 className="h-3.5 w-3.5" />
          {s.editAll}
        </button>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Device Information */}
        <div className="rounded-xl border border-slate-800/80 bg-[#0B111E] p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {s.deviceTitle}
            </h4>
            <button
              type="button"
              onClick={() => onEdit(1)}
              className="text-xs text-[#2583FF] hover:text-[#00D4FF] cursor-pointer"
            >
              {s.editShort}
            </button>
          </div>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.brand}</dt>
              <dd className="text-slate-100 text-right font-medium">
                {brandDisplay}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.model}</dt>
              <dd className="text-slate-100 text-right font-medium">
                {formData.model || '-'}
              </dd>
            </div>
            {formData.codename && (
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">{s.codename}</dt>
                <dd className="font-mono text-slate-100 text-right">
                  {formData.codename}
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.androidVersion}</dt>
              <dd className="text-slate-100 text-right">
                {formData.androidVersion || '-'}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.currentRom}</dt>
              <dd className="text-slate-100 text-right">
                {formData.currentRom || '-'}
              </dd>
            </div>
            {formData.chipset && (
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">{s.chipset}</dt>
                <dd className="text-slate-100 text-right">{formData.chipset}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Selected Services */}
        <div className="rounded-xl border border-slate-800/80 bg-[#0B111E] p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {s.servicesTitle}
            </h4>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="text-xs text-[#2583FF] hover:text-[#00D4FF] cursor-pointer"
            >
              {s.editShort}
            </button>
          </div>
          {calculation.selectedServices.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-700 bg-[#111827] px-4 py-5 text-center space-y-3">
              <p className="text-xs leading-relaxed text-slate-400">
                {s.emptyServices}
              </p>
              <button
                type="button"
                onClick={() => onEdit(2)}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#2583FF] px-4 text-xs font-semibold text-white hover:bg-[#3B93FF] cursor-pointer transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                {s.addServicesBtn}
              </button>
            </div>
          ) : (
            <ul className="space-y-2.5 text-sm">
              {calculation.selectedServices.map((service) => {
                const localized = getLocalizedServiceEntry(service, t);
                const priceLabel = getLocalizedServicePriceLabel(service, t);
                return (
                  <li
                    key={service.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-slate-200 min-w-0 truncate">
                      {localized.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-[#00D4FF] tabular-nums">
                        {priceLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveService(service.id)}
                        aria-label={formatTemplate(s.removeAria, {
                          name: localized.name,
                        })}
                        className="p-1.5 rounded-md text-slate-500 hover:text-rose-300 hover:bg-rose-500/10 cursor-pointer transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium text-slate-300">
                {s.estimatedTotal}
              </span>
              <span className="font-mono text-lg font-bold text-white tabular-nums">
                {calculation.totalLabel}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3 text-xs">
              <span className="text-slate-400 shrink-0">{s.priceStatus}</span>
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
          </div>
        </div>

        {/* Problem Description */}
        <div className="rounded-xl border border-slate-800/80 bg-[#0B111E] p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {s.problemTitle}
            </h4>
            <button
              type="button"
              onClick={() => onEdit(3)}
              className="text-xs text-[#2583FF] hover:text-[#00D4FF] cursor-pointer"
            >
              {s.editShort}
            </button>
          </div>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.status}</dt>
              <dd className="text-slate-100 text-right font-medium">
                {conditionDisplay}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.accessTriLabel}</dt>
              <dd className="text-slate-200 text-right text-xs self-center">
                {s3.triOptions[formData.canEnterHomescreen]} /{' '}
                {s3.triOptions[formData.canEnterRecovery]} /{' '}
                {s3.triOptions[formData.canEnterFastboot]}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.bootloaderRootLabel}</dt>
              <dd className="text-slate-200 text-right">
                {s3.bootloaderOptions[formData.bootloaderStatus]} /{' '}
                {s3.rootOptions[formData.rootStatus]}
              </dd>
            </div>
          </dl>
          {(formData.issueSummary ||
            formData.sinceWhen ||
            formData.alreadyTried ||
            formData.detailedDescription) && (
            <div className="mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-300 space-y-1 leading-relaxed">
              {formData.issueSummary && (
                <p>
                  <span className="text-slate-400">{s.issueLabel}</span>{' '}
                  {formData.issueSummary}
                </p>
              )}
              {formData.sinceWhen && (
                <p>
                  <span className="text-slate-400">{s.sinceLabel}</span>{' '}
                  {formData.sinceWhen}
                </p>
              )}
              {formData.alreadyTried && (
                <p>
                  <span className="text-slate-400">{s.triedLabel}</span>{' '}
                  {formData.alreadyTried}
                </p>
              )}
              {formData.detailedDescription && (
                <p className="text-slate-300">{formData.detailedDescription}</p>
              )}
            </div>
          )}
        </div>

        {/* Method & Customer Info */}
        <div className="rounded-xl border border-slate-800/80 bg-[#0B111E] p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {s.methodCustomerTitle}
            </h4>
            <button
              type="button"
              onClick={() => onEdit(4)}
              className="text-xs text-[#2583FF] hover:text-[#00D4FF] cursor-pointer"
            >
              {s.editShort}
            </button>
          </div>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.remoteMethod}</dt>
              <dd className="text-[#00D4FF] font-medium text-right">
                {methodDisplay}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.name}</dt>
              <dd className="text-slate-100 text-right">
                {formData.customerName || s.customerFallback}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.whatsapp}</dt>
              <dd className="font-mono text-slate-100 text-right text-xs self-center">
                {formData.whatsapp || '-'}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">{s.telegram}</dt>
              <dd className="font-mono text-slate-100 text-right text-xs self-center">
                {formData.telegram || '-'}
              </dd>
            </div>
            {formData.preferredSchedule && (
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">{s.preferredSchedule}</dt>
                <dd className="text-slate-100 text-right">
                  {formData.preferredSchedule}
                </dd>
              </div>
            )}
            {formData.attachedPhotos.length > 0 && (
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">{s.attachedPhotos}</dt>
                <dd className="text-amber-300 text-right text-xs self-center">
                  {formatTemplate(s.attachedPhotosValue, {
                    count: formData.attachedPhotos.length,
                  })}
                </dd>
              </div>
            )}
          </dl>
          {formData.additionalNotes && (
            <div className="mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-300 leading-relaxed">
              <span className="text-slate-400">{s.notesLabel}</span>{' '}
              {formData.additionalNotes}
            </div>
          )}
        </div>
      </div>

      {/* Notice for photo attachment & Telegram mechanism */}
      {formData.attachedPhotos.length > 0 && (
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
          <p className="leading-relaxed">
            {formatTemplate(s.photoNotice, {
              count: formData.attachedPhotos.length,
            })}
          </p>
        </div>
      )}

      {/* Primary Send Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-5 text-sm font-semibold text-white hover:bg-[#3B93FF] active:scale-[0.99] transition-all"
        >
          <MessageCircle className="h-4 w-4" />
          {s.sendWhatsApp}
          <ExternalLink className="h-3.5 w-3.5 opacity-80" />
        </a>

        <button
          type="button"
          onClick={handleCopyForTelegram}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#00D4FF]/45 bg-[#0D1A2B] px-5 text-sm font-semibold text-[#00D4FF] hover:bg-[#13253D] cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              {s.copied}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              {s.copyTelegram}
            </>
          )}
        </button>
      </div>

      {/* Secondary Actions Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <a
          href={CONTACT.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#00D4FF] transition-colors"
        >
          <Send className="h-4 w-4" />
          {formatTemplate(s.openTelegram, { handle: CONTACT.telegramHandle })}
          <ExternalLink className="h-3.5 w-3.5 opacity-70" />
        </a>

        <button
          type="button"
          onClick={() => setShowRawPreview((prev) => !prev)}
          className="text-xs font-medium text-slate-400 hover:text-white cursor-pointer underline underline-offset-4"
        >
          {showRawPreview ? s.hidePreview : s.showPreview}
        </button>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">
        {s.telegramNotePrefix}{' '}
        <strong className="text-slate-300">{s.telegramNoteStrong}</strong>{' '}
        {s.telegramNoteMiddle}{' '}
        <span className="font-mono text-slate-300">
          {CONTACT.telegramHandle}
        </span>
        .
      </p>

      {showRawPreview && (
        <div className="rounded-xl border border-slate-800 bg-[#080B12] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">
              {s.previewTitle}
            </span>
            <button
              type="button"
              onClick={handleCopyForTelegram}
              className="text-xs text-[#00D4FF] hover:underline cursor-pointer"
            >
              {s.copyText}
            </button>
          </div>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-slate-300 max-h-80 overflow-y-auto">
            {formattedMessage}
          </pre>
        </div>
      )}
    </div>
  );
};
