export type Language = 'en' | 'id';

export interface ServiceTranslationEntry {
  name: string;
  description: string;
}

export interface CategoryTranslationEntry {
  label: string;
  shortLabel: string;
  description: string;
}

export interface MethodTranslationEntry {
  title: string;
  description: string;
  note: string;
}

export interface WhyChooseTranslationItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStepTranslationItem {
  step: number;
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqTranslationItem {
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
  };
  langSwitcher: {
    ariaLabel: string;
    enLabel: string;
    idLabel: string;
    switchToEnTitle: string;
    switchToIdTitle: string;
  };
  nav: {
    ariaLabel: string;
    services: string;
    request: string;
    process: string;
    faq: string;
    contact: string;
    requestService: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    tagline: string;
    description: string;
    requestCta: string;
    exploreCta: string;
    meta1: string;
    meta2: string;
    meta3: string;
    imageAlt: string;
    imageFallback: string;
    captionLeft: string;
    captionRight: string;
  };
  catalog: {
    kicker: string;
    heading: string;
    description: string;
    continueBtn: string;
    filterAriaLabel: string;
    allServices: string;
    priceTypes: {
      fixed: string;
      starting: string;
      free: string;
    };
    addService: string;
    removeService: string;
    selected: string;
    notSelected: string;
    freeLabel: string;
    startingLabel: string;
    categories: Record<string, CategoryTranslationEntry>;
    services: Record<string, ServiceTranslationEntry>;
  };
  priceCalc: {
    ariaLabel: string;
    heading: string;
    subtitle: string;
    reset: string;
    selectedServices: string;
    emptyState: string;
    removeAria: string;
    estimatedTotal: string;
    startingTotal: string;
    priceStatus: string;
    additionalNotes: string;
    disclaimer: string;
    status: {
      empty: string;
      free: string;
      starting: string;
      fixed: string;
    };
  };
  form: {
    kicker: string;
    heading: string;
    subtitle: string;
    steps: {
      s1Short: string;
      s1Label: string;
      s2Short: string;
      s2Label: string;
      s3Short: string;
      s3Label: string;
      s4Short: string;
      s4Label: string;
      s5Short: string;
      s5Label: string;
      s6Short: string;
    };
    stepIndicator: string;
    back: string;
    next: string;
    reviewSummary: string;
    preparing: string;
    validationToast: string;
    optionalTag: string;
    step1: {
      title: string;
      subtitle: string;
      brandLabel: string;
      brandPlaceholder: string;
      brandError: string;
      modelLabel: string;
      modelPlaceholder: string;
      modelError: string;
      codenameLabel: string;
      codenamePlaceholder: string;
      androidLabel: string;
      androidPlaceholder: string;
      androidError: string;
      romLabel: string;
      romPlaceholder: string;
      romError: string;
      chipsetLabel: string;
      chipsetPlaceholder: string;
      othersBrand: string;
    };
    step2: {
      title: string;
      subtitle: string;
      errorMinOne: string;
      errorSummary: string;
      confirmationNotice: string;
    };
    step3: {
      title: string;
      subtitle: string;
      conditionLabel: string;
      issueSummaryLabel: string;
      issueSummaryPlaceholder: string;
      sinceWhenLabel: string;
      sinceWhenPlaceholder: string;
      alreadyTriedLabel: string;
      alreadyTriedPlaceholder: string;
      homescreenLabel: string;
      recoveryLabel: string;
      fastbootLabel: string;
      bootloaderLabel: string;
      rootLabel: string;
      detailsLabel: string;
      detailsPlaceholder: string;
      triOptions: {
        Ya: string;
        Tidak: string;
        'Tidak yakin': string;
      };
      bootloaderOptions: {
        Unlocked: string;
        Locked: string;
        'Tidak yakin': string;
      };
      rootOptions: {
        Rooted: string;
        'Not Rooted': string;
        'Tidak yakin': string;
      };
      conditions: Record<string, string>;
    };
    step4: {
      title: string;
      subtitle: string;
      notice: string;
      methods: Record<string, MethodTranslationEntry>;
    };
    step5: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      whatsappLabel: string;
      whatsappPlaceholder: string;
      whatsappError: string;
      telegramLabel: string;
      telegramPlaceholder: string;
      scheduleLabel: string;
      schedulePlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      uploadLabel: string;
      uploadOptional: string;
      uploadButton: string;
      removePhotoAria: string;
      uploadHint: string;
      securityNotice: string;
      maxPhotosToast: string;
      invalidImageToast: string;
      fileTooLargeToast: string;
    };
    quickSend: {
      label: string;
      whatsapp: string;
      copyMessage: string;
      telegram: string;
      copiedToast: string;
      copyFailToast: string;
    };
  };
  summary: {
    kicker: string;
    heading: string;
    subtitle: string;
    editAll: string;
    editShort: string;
    deviceTitle: string;
    brand: string;
    model: string;
    codename: string;
    androidVersion: string;
    currentRom: string;
    chipset: string;
    servicesTitle: string;
    estimatedTotal: string;
    priceStatus: string;
    removeAria: string;
    emptyServices: string;
    addServicesBtn: string;
    problemTitle: string;
    status: string;
    accessTriLabel: string;
    bootloaderRootLabel: string;
    issueLabel: string;
    sinceLabel: string;
    triedLabel: string;
    methodCustomerTitle: string;
    remoteMethod: string;
    name: string;
    customerFallback: string;
    whatsapp: string;
    telegram: string;
    preferredSchedule: string;
    attachedPhotos: string;
    attachedPhotosValue: string;
    notesLabel: string;
    photoNotice: string;
    sendWhatsApp: string;
    copyTelegram: string;
    copied: string;
    openTelegram: string;
    showPreview: string;
    hidePreview: string;
    telegramNotePrefix: string;
    telegramNoteStrong: string;
    telegramNoteMiddle: string;
    previewTitle: string;
    copyText: string;
    copiedToast: string;
    copyFailToast: string;
  };
  whyChoose: {
    kicker: string;
    heading: string;
    description: string;
    imageAlt: string;
    imageFallback: string;
    caption: string;
    items: WhyChooseTranslationItem[];
  };
  process: {
    kicker: string;
    heading: string;
    description: string;
    stepPrefix: string;
    detailPrefix: string;
    steps: ProcessStepTranslationItem[];
  };
  faq: {
    kicker: string;
    heading: string;
    description: string;
    items: FaqTranslationItem[];
  };
  contact: {
    kicker: string;
    tagline: string;
    description: string;
    whatsappLabel: string;
    telegramLabel: string;
    requestCta: string;
    chatWhatsApp: string;
    telegramContact: string;
    quickWaMessage: string;
  };
  footer: {
    copyright: string;
    subtitle: string;
    tagline: string;
    remoteInfo: string;
    navAriaLabel: string;
    disclaimer: string;
  };
  floating: {
    whatsappAria: string;
    whatsappAriaMobile: string;
    whatsappLabel: string;
    requestService: string;
    quickWaMessage: string;
  };
  toast: {
    closeAria: string;
  };
  message: {
    greeting: string;
    intro: string;
    deviceHeader: string;
    brand: string;
    model: string;
    codename: string;
    androidVersion: string;
    currentRom: string;
    chipset: string;
    serviceHeader: string;
    noService: string;
    conditionHeader: string;
    status: string;
    homescreen: string;
    recovery: string;
    fastboot: string;
    bootloader: string;
    rootStatus: string;
    problemHeader: string;
    sinceWhen: string;
    alreadyTried: string;
    additionalDetails: string;
    methodHeader: string;
    customerHeader: string;
    name: string;
    customerFallback: string;
    whatsapp: string;
    telegram: string;
    schedule: string;
    notes: string;
    photoAttachments: string;
    photoAttachmentsValue: string;
    priceHeader: string;
    estimatedTotal: string;
    priceStatus: string;
    closing: string;
    thanks: string;
  };
}
