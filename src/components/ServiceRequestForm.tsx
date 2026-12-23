import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ImagePlus,
  ShieldAlert,
  X,
  Info,
  MessageCircle,
  Copy,
  Minus,
  Plus,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  CONTACT,
  SERVICE_CATEGORIES,
  SERVICE_METHODS,
  SERVICES,
} from '../data/services';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import {
  AttachedPhoto,
  OrderFormData,
  PriceCalculationResult,
} from '../types';
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  copyTextToClipboard,
  getLocalizedServiceEntry,
  getLocalizedServicePriceLabel,
  validateWhatsAppNumber,
} from '../utils/orderUtils';
import { DeviceErrorKey, DeviceInformation } from './DeviceInformation';
import { ProblemDescription } from './ProblemDescription';
import { PriceCalculator } from './PriceCalculator';
import { OrderSummary } from './OrderSummary';

type FormErrorKey = DeviceErrorKey | 'services' | 'whatsapp';

interface ServiceRequestFormProps {
  formData: OrderFormData;
  selectedServiceIds: string[];
  currentStep: number;
  showSummary: boolean;
  calculation: PriceCalculationResult;
  onFieldChange: <K extends keyof OrderFormData>(
    field: K,
    value: OrderFormData[K]
  ) => void;
  onToggleService: (serviceId: string) => void;
  onClearServices: () => void;
  onStepChange: (step: number) => void;
  onShowSummary: (show: boolean) => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

export const ServiceRequestForm: React.FC<ServiceRequestFormProps> = ({
  formData,
  selectedServiceIds,
  currentStep,
  showSummary,
  calculation,
  onFieldChange,
  onToggleService,
  onClearServices,
  onStepChange,
  onShowSummary,
  onNotify,
}) => {
  const { t } = useLanguage();
  const f = t.form;
  const s2 = f.step2;
  const s4 = f.step4;
  const s5 = f.step5;

  const [errors, setErrors] = useState<Partial<Record<FormErrorKey, boolean>>>(
    {}
  );
  const [summaryServicesError, setSummaryServicesError] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  const steps = [
    { id: 1, short: f.steps.s1Short, label: f.steps.s1Label },
    { id: 2, short: f.steps.s2Short, label: f.steps.s2Label },
    { id: 3, short: f.steps.s3Short, label: f.steps.s3Label },
    { id: 4, short: f.steps.s4Short, label: f.steps.s4Label },
    { id: 5, short: f.steps.s5Short, label: f.steps.s5Label },
  ];

  const scrollToFormTop = () => {
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validateStep = (step: number): boolean => {
    const nextErrors: Partial<Record<FormErrorKey, boolean>> = {};

    if (step === 1) {
      if (!formData.brand) nextErrors.brand = true;
      if (!formData.model.trim()) nextErrors.model = true;
      if (!formData.androidVersion.trim()) nextErrors.androidVersion = true;
      if (!formData.currentRom.trim()) nextErrors.currentRom = true;
    }

    if (step === 2) {
      if (selectedServiceIds.length === 0) {
        nextErrors.services = true;
        setSummaryServicesError(false);
      }
    }

    if (step === 5) {
      if (
        formData.whatsapp.trim() &&
        !validateWhatsAppNumber(formData.whatsapp)
      ) {
        nextErrors.whatsapp = true;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      onNotify(f.validationToast, 'error');
      return;
    }

    if (currentStep < 5) {
      onStepChange(currentStep + 1);
      scrollToFormTop();
    } else {
      setIsPreparing(true);
      window.setTimeout(() => {
        setIsPreparing(false);
        onShowSummary(true);
        scrollToFormTop();
      }, 240);
    }
  };

  const handleBack = () => {
    if (showSummary) {
      onShowSummary(false);
      onStepChange(5);
      scrollToFormTop();
      return;
    }
    if (currentStep > 1) {
      onStepChange(currentStep - 1);
      scrollToFormTop();
    }
  };

  const handleJumpToStep = (stepId: number) => {
    if (showSummary) {
      onShowSummary(false);
      onStepChange(stepId);
      return;
    }
    if (stepId < currentStep || validateStep(currentStep)) {
      onStepChange(stepId);
    }
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    const remainingSlots = Math.max(0, 3 - formData.attachedPhotos.length);
    if (remainingSlots === 0) {
      onNotify(s5.maxPhotosToast, 'error');
      event.target.value = '';
      return;
    }

    const accepted: AttachedPhoto[] = [];
    for (const file of files.slice(0, remainingSlots)) {
      if (!file.type.startsWith('image/')) {
        onNotify(
          formatTemplate(s5.invalidImageToast, { name: file.name }),
          'error'
        );
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        onNotify(
          formatTemplate(s5.fileTooLargeToast, { name: file.name }),
          'error'
        );
        continue;
      }
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        size: file.size,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length > 0) {
      onFieldChange('attachedPhotos', [...formData.attachedPhotos, ...accepted]);
    }
    event.target.value = '';
  };

  const handleRemovePhoto = (photoId: string) => {
    const target = formData.attachedPhotos.find((p) => p.id === photoId);
    if (target) {
      URL.revokeObjectURL(target.previewUrl);
    }
    onFieldChange(
      'attachedPhotos',
      formData.attachedPhotos.filter((p) => p.id !== photoId)
    );
  };

  const handleQuickCopyTelegram = async () => {
    const message = buildOrderMessage(formData, calculation, t);
    const ok = await copyTextToClipboard(message);
    if (ok) {
      onNotify(
        formatTemplate(f.quickSend.copiedToast, {
          handle: CONTACT.telegramHandle,
        }),
        'success'
      );
    } else {
      onNotify(f.quickSend.copyFailToast, 'error');
    }
  };

  const formattedMessage = buildOrderMessage(formData, calculation, t);
  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  return (
    <section
      id="request"
      ref={formTopRef}
      className="relative border-b border-slate-800/60 bg-[#0A0F1A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs tracking-[0.16em] text-[#00D4FF] mb-2.5">
            {f.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-white">
            {f.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
            {f.subtitle}
          </p>
        </div>

        {/* Progress Stepper */}
        <div className="mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          <ol className="flex items-center gap-2 min-w-max sm:min-w-0 sm:grid sm:grid-cols-6">
            {steps.map((step) => {
              const isCompleted = showSummary || currentStep > step.id;
              const isActive = !showSummary && currentStep === step.id;
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => handleJumpToStep(step.id)}
                    className={`w-full flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#2583FF] bg-[#122038] text-white'
                        : isCompleted
                          ? 'border-slate-700/80 bg-[#111827] text-slate-200 hover:border-[#2583FF]/50'
                          : 'border-slate-800/70 bg-[#0D1320] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums ${
                        isActive
                          ? 'bg-[#2583FF] text-white'
                          : isCompleted
                            ? 'bg-[#00D4FF]/15 text-[#00D4FF]'
                            : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {isCompleted ? <Check className="h-3.5 w-3.5" /> : step.id}
                    </span>
                    <span className="text-xs font-medium whitespace-nowrap truncate">
                      {step.short}
                    </span>
                  </button>
                </li>
              );
            })}

            <li>
              <button
                type="button"
                onClick={() => {
                  if (validateStep(1) && selectedServiceIds.length > 0) {
                    onShowSummary(true);
                  } else if (selectedServiceIds.length === 0) {
                    onStepChange(2);
                    setSummaryServicesError(true);
                    setErrors({ services: true });
                  } else {
                    onStepChange(1);
                  }
                }}
                className={`w-full flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  showSummary
                    ? 'border-[#00D4FF] bg-[#102236] text-white'
                    : 'border-slate-800/70 bg-[#0D1320] text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                    showSummary
                      ? 'bg-[#00D4FF] text-[#080B12]'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  6
                </span>
                <span className="text-xs font-medium whitespace-nowrap truncate">
                  {f.steps.s6Short}
                </span>
              </button>
            </li>
          </ol>
        </div>

        {/* Main Form + Live Price Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Form Area */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-800/80 bg-[#111827] p-5 sm:p-7 lg:p-8">
            {showSummary ? (
              <OrderSummary
                formData={formData}
                calculation={calculation}
                onEdit={(step = 1) => {
                  onShowSummary(false);
                  onStepChange(step);
                  scrollToFormTop();
                }}
                onRemoveService={onToggleService}
                onNotify={onNotify}
              />
            ) : (
              <>
                {currentStep === 1 && (
                  <DeviceInformation
                    formData={formData}
                    errors={errors}
                    onChange={(field, value) => {
                      onFieldChange(field, value);
                      const key = field as string;
                      if (
                        key === 'brand' ||
                        key === 'model' ||
                        key === 'androidVersion' ||
                        key === 'currentRom'
                      ) {
                        if (errors[key]) {
                          setErrors((prev) => {
                            const copy = { ...prev };
                            delete copy[key];
                            return copy;
                          });
                        }
                      }
                    }}
                  />
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {s2.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {s2.subtitle}
                      </p>
                    </div>

                    {errors.services && (
                      <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                        {summaryServicesError ? s2.errorSummary : s2.errorMinOne}
                      </p>
                    )}

                    <div className="space-y-6">
                      {SERVICE_CATEGORIES.map((category) => {
                        const categoryServices = SERVICES.filter(
                          (s) => s.categoryId === category.id
                        );
                        const catMeta = t.catalog.categories[category.id] ?? category;
                        return (
                          <div key={category.id}>
                            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-3">
                              {catMeta.label}
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {categoryServices.map((service) => {
                                const checked = selectedServiceIds.includes(
                                  service.id
                                );
                                const localized = getLocalizedServiceEntry(
                                  service,
                                  t
                                );
                                const priceLabel = getLocalizedServicePriceLabel(
                                  service,
                                  t
                                );
                                return (
                                  <button
                                    key={service.id}
                                    type="button"
                                    aria-pressed={checked}
                                    onClick={() => {
                                      onToggleService(service.id);
                                      if (errors.services) {
                                        setSummaryServicesError(false);
                                        setErrors((prev) => {
                                          const next = { ...prev };
                                          delete next.services;
                                          return next;
                                        });
                                      }
                                    }}
                                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left cursor-pointer transition-colors ${
                                      checked
                                        ? 'border-[#2583FF] bg-[#13223A]'
                                        : 'border-slate-800 bg-[#0B111E] hover:border-slate-600'
                                    }`}
                                  >
                                    <span
                                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                                        checked
                                          ? 'border-[#2583FF] bg-[#2583FF] text-white'
                                          : 'border-slate-600 bg-transparent'
                                      }`}
                                    >
                                      {checked && <Check className="h-3.5 w-3.5" />}
                                    </span>
                                    <span className="min-w-0 flex-1 space-y-2">
                                      <span className="flex items-start justify-between gap-2">
                                        <span className="text-sm font-medium text-white leading-snug">
                                          {localized.name}
                                        </span>
                                        <span
                                          className={`font-mono text-xs tabular-nums shrink-0 ${
                                            service.priceType === 'free'
                                              ? 'text-[#00D4FF]'
                                              : 'text-slate-200'
                                          }`}
                                        >
                                          {priceLabel}
                                        </span>
                                      </span>
                                      <span className="block text-xs leading-relaxed text-slate-400">
                                        {localized.description}
                                      </span>
                                      <span className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-800/70">
                                        <span
                                          className={`text-[11px] font-medium ${
                                            checked ? 'text-[#00D4FF]' : 'text-slate-500'
                                          }`}
                                        >
                                          {checked ? t.catalog.selected : t.catalog.notSelected}
                                        </span>
                                        <span
                                          className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                                            checked ? 'text-rose-300' : 'text-[#2583FF]'
                                          }`}
                                        >
                                          {checked ? (
                                            <>
                                              <Minus className="h-3 w-3" />
                                              {t.catalog.removeService}
                                            </>
                                          ) : (
                                            <>
                                              <Plus className="h-3 w-3" />
                                              {t.catalog.addService}
                                            </>
                                          )}
                                        </span>
                                      </span>
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {calculation.requiresAdminConfirmation && (
                      <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                        <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
                        <p className="leading-relaxed">
                          {s2.confirmationNotice}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 3 && (
                  <ProblemDescription
                    formData={formData}
                    onChange={onFieldChange}
                  />
                )}

                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {s4.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {s4.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {SERVICE_METHODS.map((method) => {
                        const selected = formData.serviceMethod === method.id;
                        const meta = s4.methods[method.id] ?? method;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => onFieldChange('serviceMethod', method.id)}
                            className={`rounded-xl border p-5 text-left cursor-pointer transition-colors ${
                              selected
                                ? 'border-[#2583FF] bg-[#13223A]'
                                : 'border-slate-800 bg-[#0B111E] hover:border-slate-600'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-base font-semibold text-white">
                                {meta.title}
                              </span>
                              <span
                                className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                                  selected
                                    ? 'border-[#2583FF] bg-[#2583FF] text-white'
                                    : 'border-slate-600'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" />}
                              </span>
                            </div>
                            <p className="text-sm text-slate-300 leading-relaxed">
                              {meta.description}
                            </p>
                            <p className="mt-2.5 text-xs text-slate-400">
                              {meta.note}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#0B111E] p-4 text-xs text-slate-300">
                      <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#00D4FF]" />
                      <p className="leading-relaxed">{s4.notice}</p>
                    </div>
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {s5.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {s5.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          {s5.nameLabel}
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          value={formData.customerName}
                          onChange={(e) =>
                            onFieldChange('customerName', e.target.value)
                          }
                          placeholder={s5.namePlaceholder}
                          className="lab-input h-11 px-3.5"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="customer-wa"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          {s5.whatsappLabel}
                        </label>
                        <input
                          id="customer-wa"
                          type="tel"
                          value={formData.whatsapp}
                          onChange={(e) => {
                            onFieldChange('whatsapp', e.target.value);
                            if (errors.whatsapp) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.whatsapp;
                                return next;
                              });
                            }
                          }}
                          placeholder={s5.whatsappPlaceholder}
                          className={`lab-input h-11 px-3.5 font-mono text-sm ${
                            errors.whatsapp ? 'border-rose-500/80' : ''
                          }`}
                        />
                        {errors.whatsapp && (
                          <p className="mt-1.5 text-xs text-rose-400">
                            {s5.whatsappError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customer-tg"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          {s5.telegramLabel}
                        </label>
                        <input
                          id="customer-tg"
                          type="text"
                          value={formData.telegram}
                          onChange={(e) =>
                            onFieldChange('telegram', e.target.value)
                          }
                          placeholder={s5.telegramPlaceholder}
                          className="lab-input h-11 px-3.5 font-mono text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="preferred-schedule"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          {s5.scheduleLabel}
                        </label>
                        <input
                          id="preferred-schedule"
                          type="text"
                          value={formData.preferredSchedule}
                          onChange={(e) =>
                            onFieldChange('preferredSchedule', e.target.value)
                          }
                          placeholder={s5.schedulePlaceholder}
                          className="lab-input h-11 px-3.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="additional-notes"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        {s5.notesLabel}
                      </label>
                      <textarea
                        id="additional-notes"
                        rows={3}
                        value={formData.additionalNotes}
                        onChange={(e) =>
                          onFieldChange('additionalNotes', e.target.value)
                        }
                        placeholder={s5.notesPlaceholder}
                        className="lab-input p-3.5 resize-y"
                      />
                    </div>

                    {/* Optional screenshot/photo upload */}
                    <div>
                      <p className="text-xs font-medium text-slate-300 mb-2">
                        {s5.uploadLabel}{' '}
                        <span className="text-slate-500">
                          {s5.uploadOptional}
                        </span>
                      </p>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 bg-[#0B111E] px-4 py-4 text-xs sm:text-sm text-slate-300 hover:border-[#2583FF] hover:text-white cursor-pointer transition-colors"
                      >
                        <ImagePlus className="h-4 w-4 text-[#2583FF]" />
                        {s5.uploadButton}
                      </button>

                      {formData.attachedPhotos.length > 0 && (
                        <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {formData.attachedPhotos.map((photo) => (
                            <div
                              key={photo.id}
                              className="relative group overflow-hidden rounded-lg border border-slate-800 bg-[#0B111E]"
                            >
                              <img
                                src={photo.previewUrl}
                                alt={photo.name}
                                className="h-24 w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemovePhoto(photo.id)}
                                aria-label={formatTemplate(s5.removePhotoAria, {
                                  name: photo.name,
                                })}
                                className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-[#080B12]/85 text-slate-200 flex items-center justify-center hover:bg-rose-600 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                              <p className="truncate px-2 py-1 text-[11px] text-slate-400">
                                {photo.name}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="mt-2 text-[11.5px] text-slate-500">
                        {s5.uploadHint}
                      </p>
                    </div>

                    {/* Security & privacy reminder */}
                    <div className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#0B111E] p-3.5 text-xs text-slate-300">
                      <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#00D4FF]" />
                      <p className="leading-relaxed">{s5.securityNotice}</p>
                    </div>
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className={`inline-flex h-11 items-center gap-2 rounded-lg border border-slate-700 px-4 text-sm font-medium transition-colors ${
                      currentStep === 1
                        ? 'text-slate-600 border-slate-800 cursor-not-allowed'
                        : 'text-slate-200 hover:border-slate-500 hover:text-white cursor-pointer'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {f.back}
                  </button>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline font-mono text-xs text-slate-500 tabular-nums">
                      {formatTemplate(f.stepIndicator, {
                        current: currentStep,
                        total: 5,
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={isPreparing}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-6 text-sm font-semibold text-white hover:bg-[#3B93FF] disabled:opacity-60 cursor-pointer transition-colors"
                    >
                      {isPreparing
                        ? f.preparing
                        : currentStep === 5
                          ? f.reviewSummary
                          : f.next}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sticky Right Sidebar: Live Price Calculator + Quick Send */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <PriceCalculator
              calculation={calculation}
              additionalNotes={formData.additionalNotes}
              onRemoveService={onToggleService}
              onClearAll={onClearServices}
            />

            {!showSummary && (
              <div className="rounded-2xl border border-slate-800/80 bg-[#111827] p-5 space-y-2.5">
                <p className="text-xs font-medium text-slate-400">
                  {f.quickSend.label}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2583FF]/15 border border-[#2583FF]/45 px-4 text-xs font-semibold text-white hover:bg-[#2583FF] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  {f.quickSend.whatsapp}
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleQuickCopyTelegram}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B111E] px-3 text-xs font-medium text-slate-200 hover:border-[#00D4FF]/60 hover:text-[#00D4FF] cursor-pointer transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {f.quickSend.copyMessage}
                  </button>
                  <a
                    href={CONTACT.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B111E] px-3 text-xs font-medium text-slate-200 hover:border-[#00D4FF]/60 hover:text-[#00D4FF] transition-colors"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {f.quickSend.telegram}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
