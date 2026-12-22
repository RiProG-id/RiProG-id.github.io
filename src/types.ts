export type ServiceCategoryId =
  | 'root-modification'
  | 'ubl-flashing'
  | 'custom-rom'
  | 'troubleshooting'
  | 'bundling';

export type PriceType = 'fixed' | 'starting' | 'free' | 'quotation';

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  description: string;
  price: number | null;
  priceType: PriceType;
  priceLabel: string;
  includes?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export type TriStateAnswer = 'Ya' | 'Tidak' | 'Tidak yakin';
export type BootloaderStatus = 'Unlocked' | 'Locked' | 'Tidak yakin';
export type RootStatus = 'Rooted' | 'Not Rooted' | 'Tidak yakin';

export type DeviceCondition =
  | 'Normal / Need Modification'
  | 'Bootloop'
  | 'Stuck Logo'
  | 'Softbrick'
  | 'Hardbrick'
  | 'Stuck Fastboot'
  | 'Stuck Recovery'
  | 'Error Flashing'
  | 'Root Failed'
  | 'System Error'
  | 'Other';

export type ServiceMethod =
  | 'AnyDesk'
  | 'RustDesk'
  | 'Remote Assistance'
  | 'Consultation First';

export interface AttachedPhoto {
  id: string;
  name: string;
  size: number;
  previewUrl: string;
}

export interface OrderFormData {
  // Step 1 — Device Information
  brand: string;
  model: string;
  codename: string;
  androidVersion: string;
  currentRom: string;
  chipset: string;
  // Step 3 — Problem Description
  condition: DeviceCondition;
  issueSummary: string;
  sinceWhen: string;
  alreadyTried: string;
  canEnterHomescreen: TriStateAnswer;
  canEnterRecovery: TriStateAnswer;
  canEnterFastboot: TriStateAnswer;
  bootloaderStatus: BootloaderStatus;
  rootStatus: RootStatus;
  detailedDescription: string;
  // Step 4 — Service Method
  serviceMethod: ServiceMethod;
  // Step 5 — Additional Information
  customerName: string;
  whatsapp: string;
  telegram: string;
  preferredSchedule: string;
  additionalNotes: string;
  attachedPhotos: AttachedPhoto[];
}

export interface PriceCalculationResult {
  selectedServices: ServiceItem[];
  numericTotal: number;
  hasStartingPrice: boolean;
  hasQuotation: boolean;
  hasFreeOnly: boolean;
  totalLabel: string;
  statusLabel: string;
  requiresAdminConfirmation: boolean;
}
