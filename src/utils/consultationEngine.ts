import { CONTACT, SERVICES } from '../data/services';
import { formatTemplate } from '../i18n/translations';
import type { TranslationDictionary } from '../i18n/types';
import {
  ConditionId,
  ConsultationAnswers,
  ConsultationGoalId,
  ConsultationRecommendation,
  ConsultationStepId,
  PriceCalculationResult,
  ServiceItem,
} from '../types';

export const INITIAL_CONSULTATION_ANSWERS: ConsultationAnswers = {
  goal: null,
  goalCustomText: '',
  name: '',
  device: '',
  androidVersion: '',
  condition: null,
  conditionCustomText: '',
  issueDetail: '',
  priorActions: '',
  remoteMethod: null,
  notes: '',
};

export function formatIDR(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((item) => item.id === id);
}

/**
 * Internal price calculation helper used exclusively by the guided consultation
 * engine to compute transparent cost estimates (never final quotes).
 */
export function calculateInternalEstimate(
  serviceIds: string[],
  t: TranslationDictionary
): PriceCalculationResult {
  const uniqueIds = Array.from(new Set(serviceIds));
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
  let statusLabel = t.chat.estimateStatus.diagnosis;

  if (selectedServices.length === 0 || hasFreeOnly) {
    totalLabel = t.chat.estimateFreeLabel;
    statusLabel = t.chat.estimateStatus.diagnosis;
  } else if (hasStartingPrice) {
    totalLabel = formatTemplate(t.chat.estimateStartingFormat, {
      total: formatIDR(numericTotal),
    });
    statusLabel = t.chat.estimateStatus.minimum;
  } else {
    totalLabel = formatTemplate(t.chat.estimateStartingFormat, {
      total: formatIDR(numericTotal),
    });
    statusLabel = t.chat.estimateStatus.estimated;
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

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

export function detectConditionFromText(raw: string): ConditionId | null {
  const text = normalize(raw);
  if (!text) return null;
  if (/(bootloop|boot loop|restart terus|restart berulang|nyala mati|keeps restarting|looping)/.test(text)) {
    return 'bootloop';
  }
  if (/(stuck logo|hang logo|mentok logo|stuck di logo|freeze logo)/.test(text)) {
    return 'stuck_logo';
  }
  if (/(fastboot|recovery mode|twrp|orangefox|stuck fastboot|stuck recovery|mentok fastboot|mentok recovery)/.test(text)) {
    if (/(stuck|mentok|gak bisa keluar|tidak bisa keluar|masuk terus|trapped)/.test(text)) {
      return 'stuck_mode';
    }
  }
  if (/(softbrick|soft brick|hardbrick|brick|mati total|matot|gagal flash|failed flash|error flash)/.test(text)) {
    return 'softbrick';
  }
  if (/(crash|force close|error|konflik|conflict|bug|error sistem|system error|fc terus|blank)/.test(text)) {
    return 'system_error';
  }
  if (/(normal|lancar|masih nyala|masih bisa dipakai|baik|works fine)/.test(text)) {
    return 'normal';
  }
  return null;
}

export function classifyGoalFromText(raw: string): ConsultationGoalId {
  const text = normalize(raw);
  if (!text) return 'consult';

  if (
    /(bootloop|boot loop|stuck|mentok|softbrick|brick|gagal flash|mati|restart terus|force close|crash|rusak|error|perbaiki|fix|pulih|recover|nyangkut)/.test(
      text
    )
  ) {
    return 'repair';
  }
  if (
    /(custom rom|ganti rom|lineage|evolution|crdroid|pixel experience|derpfest|arrow|update rom|upgrade rom)/.test(
      text
    )
  ) {
    return 'custom_rom';
  }
  if (
    /(root|magisk|kernelsu|ksu|apatch|zygisk|lsposed|modul|module|play integrity|safetynet|hide root)/.test(
      text
    )
  ) {
    return 'root';
  }
  if (
    /(ubl|unlock bootloader|bootloader|stock rom|flash ulang|firmware|twrp|orangefox|recovery|downgrade|unbrick)/.test(
      text
    )
  ) {
    return 'ubl_flash';
  }
  if (
    /(debloat|lemot|lag|berat|bloatware|hapus aplikasi|iklan|optimasi|optimize|hemat baterai|baterai boros|ram penuh|ringan|kencang)/.test(
      text
    )
  ) {
    return 'optimize';
  }
  return 'consult';
}

function goalTextMentionsIssue(answers: ConsultationAnswers): boolean {
  const combined = `${answers.goalCustomText} ${answers.issueDetail}`;
  return detectConditionFromText(combined) !== null && detectConditionFromText(combined) !== 'normal';
}

/**
 * Adaptive conversation flow: skips irrelevant questions automatically based on
 * the visitor's goal and device state.
 */
export function getActiveSteps(answers: ConsultationAnswers): ConsultationStepId[] {
  const steps: ConsultationStepId[] = ['goal', 'name', 'device', 'androidVersion'];

  const needsCondition =
    answers.goal === 'repair' ||
    answers.goal === 'ubl_flash' ||
    answers.goal === 'consult' ||
    goalTextMentionsIssue(answers);

  if (needsCondition) {
    steps.push('condition');
  }

  steps.push('issueDetail');

  const conditionIndicatesProblem =
    answers.condition !== null && answers.condition !== 'normal';

  const needsPriorActions =
    answers.goal === 'repair' ||
    answers.goal === 'ubl_flash' ||
    answers.goal === 'consult' ||
    conditionIndicatesProblem;

  if (needsPriorActions) {
    steps.push('priorActions');
  }

  steps.push('remoteMethod', 'notes', 'summary');
  return steps;
}

export function getNextStep(
  current: ConsultationStepId,
  answers: ConsultationAnswers
): ConsultationStepId {
  const steps = getActiveSteps(answers);
  const idx = steps.indexOf(current);
  if (idx === -1 || idx >= steps.length - 1) return 'summary';
  return steps[idx + 1];
}

export function getPreviousStep(
  current: ConsultationStepId,
  answers: ConsultationAnswers
): ConsultationStepId | null {
  const steps = getActiveSteps(answers);
  const idx = steps.indexOf(current);
  if (idx <= 0) return null;
  return steps[idx - 1];
}

export function getStepProgress(
  current: ConsultationStepId,
  answers: ConsultationAnswers
): { current: number; total: number; percent: number } {
  const steps = getActiveSteps(answers).filter((s) => s !== 'summary');
  if (current === 'summary') {
    return { current: steps.length, total: steps.length, percent: 100 };
  }
  const idx = steps.indexOf(current);
  const currentNum = idx >= 0 ? idx + 1 : 1;
  return {
    current: currentNum,
    total: steps.length,
    percent: Math.round((currentNum / Math.max(1, steps.length)) * 100),
  };
}

/**
 * Maps conversational answers to internal HK-Z LAB services and a natural,
 * honest technical recommendation without exposing any service catalog.
 */
export function buildConsultationRecommendation(
  answers: ConsultationAnswers,
  t: TranslationDictionary
): ConsultationRecommendation {
  const text = normalize(
    `${answers.goalCustomText} ${answers.conditionCustomText} ${answers.issueDetail} ${answers.priorActions}`
  );
  const condition = answers.condition ?? detectConditionFromText(text);

  let internalServiceIds: string[] = ['initial-diagnosis'];
  let directionKey: ConsultationRecommendation['directionKey'] = 'initial_diagnosis';

  // Priority 1: Device fault / recovery cases
  if (
    answers.goal === 'repair' ||
    condition === 'bootloop' ||
    condition === 'stuck_logo' ||
    condition === 'softbrick' ||
    condition === 'stuck_mode'
  ) {
    if (condition === 'bootloop' || condition === 'stuck_logo' || /(bootloop|stuck logo|mentok logo|restart)/.test(text)) {
      internalServiceIds = ['fix-bootloop'];
      directionKey = 'bootloop_recovery';
    } else if (condition === 'softbrick' || condition === 'stuck_mode' || /(softbrick|brick|fastboot|gagal flash|stuck recovery)/.test(text)) {
      internalServiceIds = ['software-recovery'];
      directionKey = 'software_recovery';
    } else if (condition === 'system_error' || /(crash|error|konflik|modul|bug)/.test(text)) {
      internalServiceIds = ['software-troubleshooting'];
      directionKey = 'software_troubleshoot';
    } else {
      internalServiceIds = ['initial-diagnosis'];
      directionKey = 'initial_diagnosis';
    }
  } else if (answers.goal === 'root') {
    const wantsKernelSu = /(kernelsu|ksu|kernel su)/.test(text);
    const wantsMagisk = /(magisk|zygisk)/.test(text);
    const wantsModule = /(modul|module|lsposed|play integrity)/.test(text) && !wantsKernelSu && !wantsMagisk;

    if (wantsKernelSu) {
      internalServiceIds = ['kernelsu-root'];
      directionKey = 'root_kernelsu';
    } else if (wantsMagisk) {
      internalServiceIds = ['magisk-root'];
      directionKey = 'root_magisk';
    } else if (wantsModule) {
      internalServiceIds = ['install-module'];
      directionKey = 'module_install';
    } else {
      internalServiceIds = ['magisk-root'];
      directionKey = 'root_general';
    }
  } else if (answers.goal === 'ubl_flash') {
    const wantsUbl = /(ubl|unlock|bootloader)/.test(text);
    const wantsRecovery = /(twrp|orangefox|custom recovery|recovery)/.test(text);
    const wantsFirmware = /(update firmware|pembaruan firmware|vendor|radio|firmware update)/.test(text);
    const wantsStock = /(stock|flash ulang|firmware resmi|standar|bawaan|reinstall)/.test(text);

    if (wantsStock) {
      internalServiceIds = ['stock-rom-flashing'];
      directionKey = 'stock_flash';
    } else if (wantsRecovery) {
      internalServiceIds = ['custom-recovery'];
      directionKey = 'custom_recovery';
    } else if (wantsFirmware) {
      internalServiceIds = ['firmware-update'];
      directionKey = 'firmware_update';
    } else if (wantsUbl) {
      internalServiceIds = ['ubl-assistance'];
      directionKey = 'ubl_assist';
    } else {
      internalServiceIds = ['ubl-assistance'];
      directionKey = 'ubl_flash_general';
    }
  } else if (answers.goal === 'custom_rom') {
    const wantsUpdate = /(update|perbarui|upgrade|naik versi|pembaruan)/.test(text);
    if (wantsUpdate) {
      internalServiceIds = ['custom-rom-update'];
      directionKey = 'custom_rom_update';
    } else {
      internalServiceIds = ['custom-rom-install'];
      directionKey = 'custom_rom_install';
    }
  } else if (answers.goal === 'optimize') {
    const wantsDebloat = /(debloat|bloat|iklan|hapus aplikasi|bawaan|remove)/.test(text);
    const wantsTuning = /(optimasi|optimi|tuning|performa|performance|baterai|battery|ram|keduanya|both|semua)/.test(text);
    if (/(keduanya|both|debloat.*optimi|optimi.*debloat)/.test(text) || (wantsDebloat && wantsTuning)) {
      internalServiceIds = ['debloat-system', 'system-optimization'];
      directionKey = 'optimize_both';
    } else if (wantsDebloat) {
      internalServiceIds = ['debloat-system'];
      directionKey = 'optimize_debloat';
    } else {
      internalServiceIds = ['system-optimization'];
      directionKey = 'optimize_system';
    }
  } else if (condition === 'system_error') {
    internalServiceIds = ['software-troubleshooting'];
    directionKey = 'software_troubleshoot';
  }

  const calculation = calculateInternalEstimate(internalServiceIds, t);
  return {
    internalServiceIds,
    directionKey,
    calculation,
    estimateIsMinimum: !calculation.hasFreeOnly,
    isFreeDiagnosis: calculation.hasFreeOnly,
  };
}

export function buildConsultationMessage(
  answers: ConsultationAnswers,
  recommendation: ConsultationRecommendation,
  t: TranslationDictionary
): string {
  const m = t.chat.message;
  const c = t.chat;
  const activeSteps = getActiveSteps(answers);

  const lines: string[] = [m.greeting, '', m.intro, ''];

  lines.push(m.detailsHeader);
  if (answers.name.trim()) {
    lines.push(`${m.name}: ${answers.name.trim()}`);
  }
  lines.push(`${m.device}: ${answers.device.trim() || '-'}`);
  if (answers.androidVersion.trim()) {
    lines.push(`${m.androidVersion}: ${answers.androidVersion.trim()}`);
  }

  const goalLabel = answers.goal ? c.goalLabels[answers.goal] : c.goalLabels.consult;
  lines.push(`${m.goal}: ${answers.goalCustomText.trim() ? `${goalLabel} (${answers.goalCustomText.trim()})` : goalLabel}`);

  if (activeSteps.includes('condition') && (answers.condition || answers.conditionCustomText.trim())) {
    const condLabel = answers.condition ? c.conditionLabels[answers.condition] : answers.conditionCustomText.trim();
    lines.push(`${m.condition}: ${condLabel}`);
  }

  if (answers.issueDetail.trim()) {
    lines.push(`${m.issueDetail}: ${answers.issueDetail.trim()}`);
  }

  if (activeSteps.includes('priorActions') && answers.priorActions.trim()) {
    lines.push(`${m.priorActions}: ${answers.priorActions.trim()}`);
  }

  if (answers.remoteMethod) {
    lines.push(`${m.remoteMethod}: ${c.remoteLabels[answers.remoteMethod]}`);
  }

  if (answers.notes.trim()) {
    lines.push(`${m.notes}: ${answers.notes.trim()}`);
  }

  lines.push(
    '',
    m.estimateHeader,
    `${m.direction}: ${c.directions[recommendation.directionKey].title}`,
    `${m.estimate}: ${recommendation.calculation.totalLabel}`,
    `${m.warningLabel}: ${c.priceWarning}`,
    '',
    m.closing
  );

  return lines.join('\n');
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
