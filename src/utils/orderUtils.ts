import { CONTACT, SERVICES } from '../data/services';
import { formatTemplate } from '../i18n/translations';
import type { TranslationDictionary } from '../i18n/types';
import { OrderFormData, PriceCalculationResult, ServiceItem } from '../types';

export function formatIDR(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((item) => item.id === id);
}

export function getLocalizedServiceEntry(
  service: ServiceItem,
  t: TranslationDictionary
): { name: string; description: string } {
  const entry = t.catalog.services[service.id];
  if (!entry) {
    return {
      name: service.name,
      description: service.description,
    };
  }
  return {
    name: entry.name,
    description: entry.description,
  };
}

export function getLocalizedServicePriceLabel(
  service: ServiceItem,
  t: TranslationDictionary
): string {
  if (service.priceType === 'free') return t.catalog.freeLabel;
  if (service.priceType === 'starting') {
    return formatTemplate(t.catalog.startingLabel, {
      price: formatIDR(service.price),
    });
  }
  return formatIDR(service.price);
}

export function calculatePrice(
  selectedIds: string[],
  t: TranslationDictionary
): PriceCalculationResult {
  const uniqueIds = Array.from(new Set(selectedIds));
  const selectedServices = uniqueIds
    .map((id) => getServiceById(id))
    .filter((item): item is ServiceItem => Boolean(item));

  let numericTotal = 0;
  let hasStartingPrice = false;
  let hasPaidService = false;

  for (const service of selectedServices) {
    if (service.priceType === 'fixed') {
      numericTotal += service.price;
      hasPaidService = true;
    } else if (service.priceType === 'starting') {
      numericTotal += service.price;
      hasStartingPrice = true;
      hasPaidService = true;
    }
  }

  const hasFreeOnly = selectedServices.length > 0 && !hasPaidService;
  const requiresAdminConfirmation = hasStartingPrice;

  let totalLabel = 'Rp0';
  let statusLabel = t.priceCalc.status.empty;

  if (selectedServices.length === 0) {
    totalLabel = 'Rp0';
    statusLabel = t.priceCalc.status.empty;
  } else if (hasFreeOnly) {
    totalLabel = t.catalog.freeLabel;
    statusLabel = t.priceCalc.status.free;
  } else if (hasStartingPrice) {
    totalLabel = formatTemplate(t.priceCalc.startingTotal, {
      total: formatIDR(numericTotal),
    });
    statusLabel = t.priceCalc.status.starting;
  } else {
    totalLabel = formatIDR(numericTotal);
    statusLabel = t.priceCalc.status.fixed;
  }

  return {
    selectedServices,
    numericTotal,
    hasStartingPrice,
    hasFreeOnly,
    totalLabel,
    statusLabel,
    requiresAdminConfirmation,
  };
}

export function buildOrderMessage(
  formData: OrderFormData,
  calc: PriceCalculationResult,
  t: TranslationDictionary
): string {
  const m = t.message;
  const s3 = t.form.step3;

  const brandDisplay =
    formData.brand === 'Others'
      ? t.form.step1.othersBrand
      : formData.brand || '-';

  const deviceLines = [
    `${m.brand}: ${brandDisplay}`,
    `${m.model}: ${formData.model.trim() || '-'}`,
    ...(formData.codename.trim()
      ? [`${m.codename}: ${formData.codename.trim()}`]
      : []),
    `${m.androidVersion}: ${formData.androidVersion.trim() || '-'}`,
    `${m.currentRom}: ${formData.currentRom.trim() || '-'}`,
    ...(formData.chipset.trim()
      ? [`${m.chipset}: ${formData.chipset.trim()}`]
      : []),
  ];

  const serviceLines =
    calc.selectedServices.length > 0
      ? calc.selectedServices.map((s) => {
          const localized = getLocalizedServiceEntry(s, t);
          const priceLabel = getLocalizedServicePriceLabel(s, t);
          return `- ${localized.name}: ${priceLabel}`;
        })
      : [m.noService];

  const conditionDisplay =
    s3.conditions[formData.condition] ?? formData.condition;
  const methodDisplay =
    t.form.step4.methods[formData.serviceMethod]?.title ??
    formData.serviceMethod;

  const conditionLines = [
    `${m.status}: ${conditionDisplay}`,
    `${m.homescreen}: ${s3.triOptions[formData.canEnterHomescreen]}`,
    `${m.recovery}: ${s3.triOptions[formData.canEnterRecovery]}`,
    `${m.fastboot}: ${s3.triOptions[formData.canEnterFastboot]}`,
    `${m.bootloader}: ${s3.bootloaderOptions[formData.bootloaderStatus]}`,
    `${m.rootStatus}: ${s3.rootOptions[formData.rootStatus]}`,
  ];

  const problemDetails: string[] = [];
  if (formData.issueSummary.trim()) {
    problemDetails.push(formData.issueSummary.trim());
  }
  if (formData.sinceWhen.trim()) {
    problemDetails.push(`${m.sinceWhen}: ${formData.sinceWhen.trim()}`);
  }
  if (formData.alreadyTried.trim()) {
    problemDetails.push(`${m.alreadyTried}: ${formData.alreadyTried.trim()}`);
  }
  if (formData.detailedDescription.trim()) {
    problemDetails.push(
      `${m.additionalDetails}: ${formData.detailedDescription.trim()}`
    );
  }
  if (problemDetails.length === 0) {
    problemDetails.push('-');
  }

  const customerLines = [
    `${m.name}: ${formData.customerName.trim() || m.customerFallback}`,
    `${m.whatsapp}: ${formData.whatsapp.trim() || '-'}`,
    `${m.telegram}: ${formData.telegram.trim() || '-'}`,
    ...(formData.preferredSchedule.trim()
      ? [`${m.schedule}: ${formData.preferredSchedule.trim()}`]
      : []),
    ...(formData.additionalNotes.trim()
      ? [`${m.notes}: ${formData.additionalNotes.trim()}`]
      : []),
    ...(formData.attachedPhotos.length > 0
      ? [
          `${m.photoAttachments}: ${formatTemplate(m.photoAttachmentsValue, {
            count: formData.attachedPhotos.length,
          })}`,
        ]
      : []),
  ];

  const priceLines = [
    `${m.estimatedTotal}: ${calc.totalLabel}`,
    `${m.priceStatus}: ${calc.statusLabel}`,
  ];

  return [
    m.greeting,
    '',
    m.intro,
    '',
    m.deviceHeader,
    ...deviceLines,
    '',
    m.serviceHeader,
    ...serviceLines,
    '',
    m.conditionHeader,
    ...conditionLines,
    '',
    m.problemHeader,
    ...problemDetails,
    '',
    m.methodHeader,
    methodDisplay,
    '',
    m.customerHeader,
    ...customerLines,
    '',
    m.priceHeader,
    ...priceLines,
    '',
    m.closing,
    '',
    m.thanks,
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    textArea.style.top = '-9999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
}

export function validateWhatsAppNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true; // Optional field
  const digits = trimmed.replace(/[^\d+]/g, '');
  return /^(\+62|62|0)8\d{7,12}$/.test(digits) || /^\+?\d{9,15}$/.test(digits);
}

export const INITIAL_FORM_DATA: OrderFormData = {
  brand: '',
  model: '',
  codename: '',
  androidVersion: '',
  currentRom: '',
  chipset: '',
  condition: 'Normal / Need Modification',
  issueSummary: '',
  sinceWhen: '',
  alreadyTried: '',
  canEnterHomescreen: 'Ya',
  canEnterRecovery: 'Tidak yakin',
  canEnterFastboot: 'Ya',
  bootloaderStatus: 'Tidak yakin',
  rootStatus: 'Not Rooted',
  detailedDescription: '',
  serviceMethod: 'AnyDesk',
  customerName: '',
  whatsapp: '',
  telegram: '',
  preferredSchedule: '',
  additionalNotes: '',
  attachedPhotos: [],
};
