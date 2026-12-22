import { CONTACT, SERVICES } from '../data/services';
import { OrderFormData, PriceCalculationResult, ServiceItem } from '../types';

export function formatIDR(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((item) => item.id === id);
}

export function calculatePrice(selectedIds: string[]): PriceCalculationResult {
  const selectedServices = selectedIds
    .map((id) => getServiceById(id))
    .filter((item): item is ServiceItem => Boolean(item));

  let numericTotal = 0;
  let hasStartingPrice = false;
  let hasQuotation = false;
  let hasPaidOrQuoted = false;

  for (const service of selectedServices) {
    if (service.priceType === 'fixed' && service.price !== null) {
      numericTotal += service.price;
      hasPaidOrQuoted = true;
    } else if (service.priceType === 'starting' && service.price !== null) {
      numericTotal += service.price;
      hasStartingPrice = true;
      hasPaidOrQuoted = true;
    } else if (service.priceType === 'quotation') {
      hasQuotation = true;
      hasPaidOrQuoted = true;
    }
  }

  const hasFreeOnly = selectedServices.length > 0 && !hasPaidOrQuoted;
  const requiresAdminConfirmation = hasStartingPrice || hasQuotation;

  let totalLabel = 'Rp0';
  let statusLabel = 'Belum ada layanan dipilih';

  if (selectedServices.length === 0) {
    totalLabel = 'Rp0';
    statusLabel = 'Belum ada layanan dipilih';
  } else if (hasFreeOnly) {
    totalLabel = 'GRATIS';
    statusLabel = 'Diagnosis awal tanpa biaya';
  } else if (hasQuotation && numericTotal === 0) {
    totalLabel = 'Perlu Konfirmasi';
    statusLabel = 'By Quotation — harga final dikonfirmasi admin';
  } else if (hasQuotation && numericTotal > 0) {
    totalLabel = `${formatIDR(numericTotal)}+`;
    statusLabel = 'Estimasi awal + layanan By Quotation (konfirmasi admin)';
  } else if (hasStartingPrice) {
    totalLabel = `${formatIDR(numericTotal)}+`;
    statusLabel = 'Estimasi awal — harga final dikonfirmasi admin';
  } else {
    totalLabel = formatIDR(numericTotal);
    statusLabel = 'Estimasi harga tetap (menunggu konfirmasi perangkat)';
  }

  return {
    selectedServices,
    numericTotal,
    hasStartingPrice,
    hasQuotation,
    hasFreeOnly,
    totalLabel,
    statusLabel,
    requiresAdminConfirmation,
  };
}

export function buildOrderMessage(
  formData: OrderFormData,
  calc: PriceCalculationResult
): string {
  const deviceLines = [
    `Brand: ${formData.brand || '-'}`,
    `Model: ${formData.model.trim() || '-'}`,
    ...(formData.codename.trim() ? [`Codename: ${formData.codename.trim()}`] : []),
    `Android Version: ${formData.androidVersion.trim() || '-'}`,
    `Current ROM: ${formData.currentRom.trim() || '-'}`,
    ...(formData.chipset.trim() ? [`Chipset: ${formData.chipset.trim()}`] : []),
  ];

  const serviceLines =
    calc.selectedServices.length > 0
      ? calc.selectedServices.map((s) => `- ${s.name}: ${s.priceLabel}`)
      : ['- Belum ada layanan dipilih'];

  const conditionLines = [
    `Status: ${formData.condition}`,
    `Masuk Homescreen: ${formData.canEnterHomescreen}`,
    `Masuk Recovery: ${formData.canEnterRecovery}`,
    `Masuk Fastboot: ${formData.canEnterFastboot}`,
    `Bootloader: ${formData.bootloaderStatus}`,
    `Root Status: ${formData.rootStatus}`,
  ];

  const problemDetails: string[] = [];
  if (formData.issueSummary.trim()) {
    problemDetails.push(formData.issueSummary.trim());
  }
  if (formData.sinceWhen.trim()) {
    problemDetails.push(`Sejak kapan: ${formData.sinceWhen.trim()}`);
  }
  if (formData.alreadyTried.trim()) {
    problemDetails.push(`Yang sudah dicoba: ${formData.alreadyTried.trim()}`);
  }
  if (formData.detailedDescription.trim()) {
    problemDetails.push(`Detail tambahan: ${formData.detailedDescription.trim()}`);
  }
  if (problemDetails.length === 0) {
    problemDetails.push('-');
  }

  const customerLines = [
    `Name: ${formData.customerName.trim() || 'Customer'}`,
    `WhatsApp: ${formData.whatsapp.trim() || '-'}`,
    `Telegram: ${formData.telegram.trim() || '-'}`,
    ...(formData.preferredSchedule.trim()
      ? [`Schedule: ${formData.preferredSchedule.trim()}`]
      : []),
    ...(formData.additionalNotes.trim()
      ? [`Notes: ${formData.additionalNotes.trim()}`]
      : []),
    ...(formData.attachedPhotos.length > 0
      ? [
          `Lampiran Foto: ${formData.attachedPhotos.length} file dipilih (akan dikirim manual di chat)`,
        ]
      : []),
  ];

  const priceLines = [`Estimated Total: ${calc.totalLabel}`];
  if (calc.requiresAdminConfirmation) {
    priceLines.push(`Price Status: ${calc.statusLabel}`);
  }

  return [
    'Halo HK-Z Lab!',
    '',
    'Saya ingin melakukan request layanan Android.',
    '',
    '[ DEVICE INFORMATION ]',
    ...deviceLines,
    '',
    '[ SERVICE REQUEST ]',
    ...serviceLines,
    '',
    '[ DEVICE CONDITION ]',
    ...conditionLines,
    '',
    '[ PROBLEM DESCRIPTION ]',
    ...problemDetails,
    '',
    '[ PREFERRED METHOD ]',
    formData.serviceMethod,
    '',
    '[ CUSTOMER INFORMATION ]',
    ...customerLines,
    '',
    '[ PRICE ESTIMATION ]',
    ...priceLines,
    '',
    'Saya ingin konsultasi dan melakukan pengerjaan melalui HK-Z Lab.',
    '',
    'Terima kasih!',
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
