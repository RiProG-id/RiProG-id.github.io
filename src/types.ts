export type ServiceCategoryId =
  | 'root-modification'
  | 'ubl-flashing'
  | 'custom-rom'
  | 'troubleshooting';

export type PriceType = 'fixed' | 'starting' | 'free';

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  description: string;
  price: number;
  priceType: PriceType;
  priceLabel: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PriceCalculationResult {
  selectedServices: ServiceItem[];
  numericTotal: number;
  hasStartingPrice: boolean;
  hasFreeOnly: boolean;
  totalLabel: string;
  statusLabel: string;
  requiresAdminConfirmation: boolean;
}

export type PageId = 'home' | 'about' | 'info' | 'guide' | 'faq' | 'terms';

export type ConsultationGoalId =
  | 'repair'
  | 'root'
  | 'ubl_flash'
  | 'custom_rom'
  | 'optimize'
  | 'consult';

export type ConditionId =
  | 'normal'
  | 'bootloop'
  | 'stuck_logo'
  | 'stuck_mode'
  | 'softbrick'
  | 'system_error'
  | 'unknown';

export type RemoteOptionId =
  | 'anydesk'
  | 'rustdesk'
  | 'remote_flexible'
  | 'consultation_first';

export type ConsultationStepId =
  | 'goal'
  | 'name'
  | 'device'
  | 'androidVersion'
  | 'condition'
  | 'issueDetail'
  | 'priorActions'
  | 'remoteMethod'
  | 'notes'
  | 'summary';

export interface ConsultationAnswers {
  goal: ConsultationGoalId | null;
  goalCustomText: string;
  name: string;
  device: string;
  androidVersion: string;
  condition: ConditionId | null;
  conditionCustomText: string;
  issueDetail: string;
  priorActions: string;
  remoteMethod: RemoteOptionId | null;
  notes: string;
}

export interface ConsultationRecommendation {
  internalServiceIds: string[];
  directionKey:
    | 'bootloop_recovery'
    | 'software_recovery'
    | 'software_troubleshoot'
    | 'root_magisk'
    | 'root_kernelsu'
    | 'module_install'
    | 'root_general'
    | 'ubl_assist'
    | 'stock_flash'
    | 'custom_recovery'
    | 'firmware_update'
    | 'ubl_flash_general'
    | 'custom_rom_install'
    | 'custom_rom_update'
    | 'optimize_debloat'
    | 'optimize_system'
    | 'optimize_both'
    | 'initial_diagnosis';
  calculation: PriceCalculationResult;
  estimateIsMinimum: boolean;
  isFreeDiagnosis: boolean;
}
