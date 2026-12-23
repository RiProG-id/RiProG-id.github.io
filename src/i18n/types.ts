import type {
  ConditionId,
  ConsultationGoalId,
  ConsultationRecommendation,
  RemoteOptionId,
} from '../types';

export type Language = 'en' | 'id';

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

export interface DirectionEntry {
  title: string;
  explanation: string;
  nextNote: string;
}

export interface DomainInfoEntry {
  title: string;
  summary: string;
  examples: string;
}

export interface GuideStepEntry {
  number: string;
  title: string;
  description: string;
}

export interface TermsSectionEntry {
  title: string;
  body: string;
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
    about: string;
    info: string;
    guide: string;
    faq: string;
    terms: string;
    backHome: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    tagline: string;
    description: string;
    startCta: string;
    meta1: string;
    meta2: string;
    meta3: string;
    imageAlt: string;
    imageFallback: string;
    captionLeft: string;
    captionRight: string;
  };
  chat: {
    modalAria: string;
    assistantName: string;
    assistantSubtitle: string;
    stepLabel: string;
    back: string;
    next: string;
    skip: string;
    edit: string;
    restart: string;
    close: string;
    skippedValue: string;
    optionalTag: string;
    requiredValidation: string;
    devicePlaceholder: string;
    namePlaceholder: string;
    androidPlaceholder: string;
    goalPlaceholder: string;
    conditionPlaceholder: string;
    issuePlaceholder: string;
    priorActionsPlaceholder: string;
    notesPlaceholder: string;
    greeting1: string;
    greeting2: string;
    prompts: {
      goal: string;
      name: string;
      device: string;
      androidVersion: string;
      condition: string;
      issueDetail: Record<ConsultationGoalId, string>;
      priorActions: string;
      remoteMethod: string;
      notes: string;
      summary: string;
    };
    acks: {
      goal: Record<ConsultationGoalId, string>;
      nameWithVal: string;
      nameSkipped: string;
      device: string;
      androidWithVal: string;
      androidSkipped: string;
      condition: Record<ConditionId, string>;
      conditionCustom: string;
      issueDetail: string;
      priorActionsWithVal: string;
      priorActionsSkipped: string;
      remoteMethod: Record<RemoteOptionId, string>;
      notesWithVal: string;
      notesSkipped: string;
    };
    goalOptions: { id: ConsultationGoalId; label: string; desc: string }[];
    goalLabels: Record<ConsultationGoalId, string>;
    conditionOptions: { id: ConditionId; label: string }[];
    conditionLabels: Record<ConditionId, string>;
    detailChips: Record<ConsultationGoalId, string[]>;
    priorActionChips: string[];
    remoteOptions: { id: RemoteOptionId; label: string; desc: string }[];
    remoteLabels: Record<RemoteOptionId, string>;
    estimateFreeLabel: string;
    estimateStartingFormat: string;
    estimateStatus: {
      diagnosis: string;
      estimated: string;
      minimum: string;
    };
    priceWarning: string;
    directions: Record<ConsultationRecommendation['directionKey'], DirectionEntry>;
    summary: {
      heading: string;
      subtitle: string;
      directionLabel: string;
      estimateLabel: string;
      nameLabel: string;
      deviceLabel: string;
      androidLabel: string;
      goalLabel: string;
      conditionLabel: string;
      issueLabel: string;
      priorActionsLabel: string;
      remoteLabel: string;
      notesLabel: string;
      sendWhatsApp: string;
      restartBtn: string;
      previewToggleShow: string;
      previewToggleHide: string;
      localNotice: string;
    };
    privacyNote: string;
    message: {
      greeting: string;
      intro: string;
      detailsHeader: string;
      name: string;
      device: string;
      androidVersion: string;
      goal: string;
      condition: string;
      issueDetail: string;
      priorActions: string;
      remoteMethod: string;
      notes: string;
      estimateHeader: string;
      direction: string;
      estimate: string;
      warningLabel: string;
      closing: string;
    };
  };
  pages: {
    ctaPrompt: string;
    ctaButton: string;
    about: {
      kicker: string;
      heading: string;
      lead: string;
      imageAlt: string;
      imageFallback: string;
      caption: string;
      principlesHeading: string;
      principles: WhyChooseTranslationItem[];
    };
    info: {
      kicker: string;
      heading: string;
      lead: string;
      noteNoCatalog: string;
      domainsHeading: string;
      domains: DomainInfoEntry[];
      processHeading: string;
      processLead: string;
      steps: ProcessStepTranslationItem[];
    };
    guide: {
      kicker: string;
      heading: string;
      lead: string;
      steps: GuideStepEntry[];
      safetyHeading: string;
      safetyItems: string[];
    };
    faq: {
      kicker: string;
      heading: string;
      lead: string;
      items: FaqTranslationItem[];
    };
    terms: {
      kicker: string;
      heading: string;
      lead: string;
      sections: TermsSectionEntry[];
    };
  };
  footer: {
    copyright: string;
    subtitle: string;
    tagline: string;
    remoteInfo: string;
    navAriaLabel: string;
    disclaimer: string;
  };
  ui: {
    skipToContent: string;
    progressLabel: string;
    typingStatus: string;
    expandAssistant: string;
    collapseAssistant: string;
    jumpToAssistant: string;
    workflowLabel: string;
    workflowSteps: Array<{ index: string; title: string }>;
  };
}
