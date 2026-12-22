import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    title: 'HK-Z LAB — Android Modification & Repair',
    description:
      'Advanced Android Modification & Remote Repair Service. Root, Unlock Bootloader, Flashing, Custom ROM, Optimization, and Troubleshooting via AnyDesk / RustDesk.',
    ogDescription:
      'Modify. Optimize. Restore. Professional remote Android modification and software repair service via AnyDesk / RustDesk.',
  },
  langSwitcher: {
    ariaLabel: 'Language selector',
    enLabel: 'EN',
    idLabel: 'ID',
    switchToEnTitle: 'Switch language to English',
    switchToIdTitle: 'Switch language to Bahasa Indonesia',
  },
  nav: {
    ariaLabel: 'Primary navigation',
    services: 'Services',
    request: 'Request',
    process: 'Process',
    faq: 'FAQ',
    contact: 'Contact',
    requestService: 'Request Service',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    kicker: 'HK-Z LAB · Android Modification & Repair',
    headline: "Unlock Your Android's Full Potential.",
    tagline: 'Modify. Optimize. Restore.',
    description:
      'Advanced Android solutions with professional remote service for Root, Bootloader Unlock, Firmware Flashing, Custom ROM, and software recovery via AnyDesk or RustDesk.',
    requestCta: 'Request Service',
    exploreCta: 'Explore Services',
    meta1: 'Remote Service Available',
    meta2: 'Free Initial Diagnosis',
    meta3: 'Professional Assistance',
    imageAlt:
      'Macro studio view of a modern Android smartphone motherboard and precision tools at HK-Z LAB',
    imageFallback: 'HK-Z LAB Hardware & Software Diagnostics',
    captionLeft: 'AnyDesk · RustDesk',
    captionRight: 'Remote Software Laboratory',
  },
  catalog: {
    kicker: 'Service Catalog',
    heading: 'Choose Services Tailored to Your Device',
    description:
      'Select one or more services to automatically populate your order form and real-time price estimate.',
    continueBtn: 'Continue Request ({{count}} · {{total}})',
    filterAriaLabel: 'Filter service categories',
    allServices: 'All Services ({{count}})',
    priceTypes: {
      fixed: 'Fixed price',
      starting: 'Starting estimate',
      free: 'No charge',
      quotation: 'Admin quote',
    },
    selectService: 'Select Service',
    selected: 'Selected',
    freeLabel: 'FREE',
    quotationLabel: 'By Quotation',
    categories: {
      'root-modification': {
        label: 'Root & Modification',
        shortLabel: 'Root & Mod',
        description:
          'Clean root access, module configuration, system debloat, and everyday performance tuning.',
      },
      'ubl-flashing': {
        label: 'UBL & Flashing',
        shortLabel: 'UBL & Flash',
        description:
          'Bootloader unlock assistance, official firmware installation, and custom Recovery setup.',
      },
      'custom-rom': {
        label: 'Custom ROM',
        shortLabel: 'Custom ROM',
        description:
          'Installation, updates, and Custom ROM porting matched to device compatibility.',
      },
      troubleshooting: {
        label: 'Troubleshooting',
        shortLabel: 'Troubleshoot',
        description:
          'Free initial diagnosis and recovery for bootloop, softbrick, or system errors.',
      },
      bundling: {
        label: 'Bundling Package',
        shortLabel: 'Bundling',
        description:
          'Combined packages offering better value for complete device modifications.',
      },
    },
    services: {
      'magisk-root': {
        name: 'Magisk Root',
        description:
          'Root installation using Magisk with initial Zygisk setup and basic hide configuration.',
      },
      'kernelsu-root': {
        name: 'KernelSU Root',
        description:
          'Kernel-level root implementation for devices and kernels compatible with KernelSU.',
      },
      'install-module': {
        name: 'Install Module',
        description:
          'Safe installation and compatibility checks for Magisk or KernelSU modules.',
      },
      'debloat-system': {
        name: 'Debloat System',
        description:
          'Removal of unnecessary preinstalled apps and background services draining RAM and battery.',
      },
      'system-optimization': {
        name: 'System Optimization',
        description:
          'System parameter tuning for smoother responsiveness, memory management, and power efficiency.',
      },
      'ubl-assistance': {
        name: 'UBL Assistance',
        description:
          'Guided Bootloader unlock procedure following each brand’s official requirements.',
      },
      'stock-rom-flashing': {
        name: 'Stock ROM Flashing',
        description:
          'Clean reinstallation of official manufacturer firmware to restore factory software stability.',
      },
      'custom-recovery': {
        name: 'Custom Recovery',
        description:
          'Flashing TWRP, OrangeFox, or compatible custom Recovery for modification workflows.',
      },
      'firmware-update': {
        name: 'Firmware Update',
        description:
          'Updating firmware, radio, or vendor partitions to the latest version matching your region.',
      },
      'custom-rom-install': {
        name: 'Custom ROM Installation',
        description:
          'Clean flash of your selected Custom ROM with boot verification and core function checks.',
      },
      'custom-rom-update': {
        name: 'Custom ROM Update',
        description:
          'Updating an existing Custom ROM build while preserving your main configuration.',
      },
      'port-rom': {
        name: 'Port ROM',
        description:
          'Custom ROM porting or adaptation based on source and chipset availability.',
      },
      'initial-diagnosis': {
        name: 'Initial Diagnosis',
        description:
          'Initial software consultation and inspection to determine the safest action plan.',
      },
      'fix-bootloop': {
        name: 'Fix Bootloop',
        description:
          'Repairing devices stuck restarting or failing to boot due to software or module issues.',
      },
      'software-troubleshooting': {
        name: 'Software Troubleshooting',
        description:
          'Diagnosing and fixing system errors, app crashes, or modification module conflicts.',
      },
      'software-recovery': {
        name: 'Software Recovery',
        description:
          'System restoration from softbrick, stuck Fastboot, or failed firmware flashing.',
      },
      'bundle-root': {
        name: 'HK-Z Root Package',
        description:
          'Complete root setup package including root verification and system stability checks.',
        includes: 'Root + Verification',
      },
      'bundle-performance': {
        name: 'HK-Z Performance',
        description:
          'Combined bloatware cleanup and system tuning for lighter, faster daily performance.',
        includes: 'Debloat + Optimization',
      },
      'bundle-full': {
        name: 'Full Package',
        description:
          'End-to-end setup from custom Recovery installation and Custom ROM migration to root access.',
        includes: 'Custom ROM + Root + Recovery',
      },
      'bundle-full-mod': {
        name: 'HK-Z Full Modification',
        description:
          'All-in-one modification covering root access, module installation, and full optimization.',
        includes: 'Root + Module + Optimization',
      },
    },
  },
  priceCalc: {
    ariaLabel: 'Service price estimate',
    heading: 'Estimated Price Summary',
    subtitle: 'Automatic real-time calculation',
    reset: 'Reset',
    selectedServices: 'Selected Services ({{count}})',
    emptyState:
      'No services selected yet. Choose from the catalog or in Step 2.',
    removeAria: 'Remove {{name}}',
    estimatedTotal: 'Estimated Total',
    priceStatus: 'Price Status',
    additionalNotes: 'Additional Notes',
    disclaimer:
      'Estimated pricing may vary depending on device condition, complexity, and technical requirements. Final pricing will be confirmed by HK-Z LAB admin.',
    status: {
      empty: 'No services selected yet',
      free: 'Free initial diagnosis',
      quotationOnly: 'By Quotation — final price confirmed by admin',
      quotationMixed:
        'Initial estimate + By Quotation service (admin confirmation)',
      starting: 'Initial estimate — final price confirmed by admin',
      fixed: 'Fixed price estimate (pending device verification)',
    },
    totalQuotation: 'Quote Needed',
  },
  form: {
    kicker: 'Interactive Service Order',
    heading: 'Request Your Service',
    subtitle: 'Tell us about your device and let HK-Z LAB handle the rest.',
    steps: {
      s1Short: 'Device',
      s1Label: 'Device Information',
      s2Short: 'Services',
      s2Label: 'Service Selection',
      s3Short: 'Problem',
      s3Label: 'Problem Description',
      s4Short: 'Method',
      s4Label: 'Service Method',
      s5Short: 'Details',
      s5Label: 'Additional Info',
      s6Short: 'Summary',
    },
    stepIndicator: 'Step {{current}} of {{total}}',
    back: 'Previous',
    next: 'Next',
    reviewSummary: 'Review Order Summary',
    preparing: 'Preparing...',
    validationToast: 'Please complete the highlighted required fields first.',
    optionalTag: '(Optional)',
    step1: {
      title: 'Step 1 — Device Information',
      subtitle:
        'Enter your device specifications so we can perform an accurate compatibility check.',
      brandLabel: 'Device Brand',
      brandPlaceholder: 'Select device brand',
      brandError: 'Please select your device brand.',
      modelLabel: 'Device Model',
      modelPlaceholder: 'Example: Redmi Note 10 Pro, Galaxy A54',
      modelError: 'Please enter your device model.',
      codenameLabel: 'Codename',
      codenamePlaceholder: 'Example: sweet, alioth, raphael',
      androidLabel: 'Android Version',
      androidPlaceholder: 'Example: Android 13 / Android 14',
      androidError: 'Please enter your current Android version.',
      romLabel: 'Current ROM',
      romPlaceholder: 'Example: MIUI 14, HyperOS, One UI 6, LineageOS',
      romError: 'Please enter your current ROM.',
      chipsetLabel: 'Chipset',
      chipsetPlaceholder: 'Example: Snapdragon 732G, Dimensity 8100',
      othersBrand: 'Others',
    },
    step2: {
      title: 'Step 2 — Service Selection',
      subtitle:
        'Select one or more services. Items marked (+) or By Quotation will receive final price confirmation from our admin.',
      errorMinOne: 'Select at least one service to continue.',
      errorSummary: 'Select at least one service to view the summary.',
      confirmationNotice:
        'Your selection includes starting (+) or By Quotation services. Final pricing will be confirmed by HK-Z LAB admin after checking your device.',
    },
    step3: {
      title: 'Step 3 — Problem Description',
      subtitle:
        'Describe your device condition to help our admin complete the initial diagnosis.',
      conditionLabel: 'Current Device Condition',
      issueSummaryLabel: 'What issue are you experiencing?',
      issueSummaryPlaceholder:
        'Example: Bootloop after installing a module / want to root',
      sinceWhenLabel: 'When did the issue start?',
      sinceWhenPlaceholder: 'Example: Last night / Just now / Normal',
      alreadyTriedLabel: 'What have you tried so far?',
      alreadyTriedPlaceholder:
        'Example: Wipe cache, forced restart, haven’t tried anything yet',
      homescreenLabel: 'Can the device boot to the homescreen?',
      recoveryLabel: 'Can it enter Recovery mode?',
      fastbootLabel: 'Can it enter Fastboot mode?',
      bootloaderLabel: 'Is the Bootloader unlocked?',
      rootLabel: 'Is the device currently rooted?',
      detailsLabel: 'More Details',
      detailsPlaceholder:
        'Share timeline details or specific requests (desired Custom ROM, modules, or on-screen error messages)...',
      triOptions: {
        Ya: 'Yes',
        Tidak: 'No',
        'Tidak yakin': 'Not sure',
      },
      bootloaderOptions: {
        Unlocked: 'Unlocked',
        Locked: 'Locked',
        'Tidak yakin': 'Not sure',
      },
      rootOptions: {
        Rooted: 'Rooted',
        'Not Rooted': 'Not Rooted',
        'Tidak yakin': 'Not sure',
      },
      conditions: {
        'Normal / Need Modification': 'Normal / Need Modification',
        Bootloop: 'Bootloop',
        'Stuck Logo': 'Stuck on Logo',
        Softbrick: 'Softbrick',
        Hardbrick: 'Hardbrick',
        'Stuck Fastboot': 'Stuck in Fastboot',
        'Stuck Recovery': 'Stuck in Recovery',
        'Error Flashing': 'Flashing Error',
        'Root Failed': 'Root Failed',
        'System Error': 'System Error',
        Other: 'Other',
      },
    },
    step4: {
      title: 'Step 4 — Service Method',
      subtitle:
        'Choose your preferred communication and remote access method.',
      notice:
        'Remote service requires a stable internet connection and occasional user assistance (such as pressing Fastboot or Recovery button combinations on your device).',
      methods: {
        AnyDesk: {
          title: 'AnyDesk',
          description:
            'Direct remote session on your PC or laptop using AnyDesk.',
          note: 'Recommended for flashing, UBL, and root.',
        },
        RustDesk: {
          title: 'RustDesk',
          description:
            'Lightweight open-source remote alternative with stable, encrypted connections.',
          note: 'Ideal if you prefer RustDesk.',
        },
        'Remote Assistance': {
          title: 'Remote Assistance',
          description:
            'Guided step-by-step remote assistance for specific technical procedures.',
          note: 'Remote platform will be agreed upon with admin.',
        },
        'Consultation First': {
          title: 'Consultation First',
          description:
            'Initial consultation before deciding the best service method.',
          note: 'Best if you are unsure about your device status.',
        },
      },
    },
    step5: {
      title: 'Step 5 — Additional Information',
      subtitle:
        'All fields in this step are optional and help our admin reach you more easily.',
      nameLabel: 'Customer Name',
      namePlaceholder: 'Your name or nickname',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: '08xxxxxxxxxx',
      whatsappError: 'Invalid WhatsApp number format (example: 081234567890).',
      telegramLabel: 'Telegram Username',
      telegramPlaceholder: '@username',
      scheduleLabel: 'Preferred Schedule',
      schedulePlaceholder: 'Example: Tonight at 20:00 WIB',
      notesLabel: 'Additional Notes',
      notesPlaceholder: 'Extra notes for admin...',
      uploadLabel: 'Upload Proof / Device Condition Photos',
      uploadOptional: '(Optional, max 3 images)',
      uploadButton: 'Choose Screenshot / Device Photo',
      removePhotoAria: 'Remove photo {{name}}',
      uploadHint:
        'Photo previews stay strictly inside your browser. Attach them manually once your WhatsApp or Telegram chat opens.',
      securityNotice:
        'For your safety, never enter account passwords, OTP codes, screen PINs, or any sensitive credentials in this form.',
      maxPhotosToast: 'A maximum of 3 reference photos can be attached.',
      invalidImageToast: '{{name}} is not a supported image file.',
      fileTooLargeToast: '{{name}} exceeds the 5 MB file size limit.',
    },
    quickSend: {
      label: 'Direct Send',
      whatsapp: 'Send via WhatsApp',
      copyMessage: 'Copy Message',
      telegram: 'Telegram',
      copiedToast: 'Message copied. Paste it into Telegram {{handle}}.',
      copyFailToast: 'Failed to copy message. Please open the order summary.',
    },
  },
  summary: {
    kicker: 'Order Summary',
    heading: 'Review Your Order Summary',
    subtitle:
      'Double-check your device details and selected services before sending to HK-Z LAB admin.',
    editAll: 'Edit Information',
    editShort: 'Edit',
    deviceTitle: 'Device Information',
    brand: 'Brand',
    model: 'Model',
    codename: 'Codename',
    androidVersion: 'Android Version',
    currentRom: 'Current ROM',
    chipset: 'Chipset',
    servicesTitle: 'Selected Services',
    estimatedTotal: 'Estimated Total',
    problemTitle: 'Problem & Condition',
    status: 'Status',
    accessTriLabel: 'Homescreen / Recovery / Fastboot',
    bootloaderRootLabel: 'Bootloader / Root',
    issueLabel: 'Issue:',
    sinceLabel: 'Since:',
    triedLabel: 'Tried:',
    methodCustomerTitle: 'Method & Customer',
    remoteMethod: 'Remote Method',
    name: 'Name',
    customerFallback: 'Customer',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    preferredSchedule: 'Preferred Schedule',
    attachedPhotos: 'Attached Photos',
    attachedPhotosValue: '{{count}} file(s) (send manually in chat)',
    notesLabel: 'Notes:',
    photoNotice:
      'WhatsApp and Telegram links carry text only. After the chat opens, please manually attach your {{count}} device photo(s).',
    sendWhatsApp: 'Confirm & Send via WhatsApp',
    copyTelegram: 'Copy for Telegram',
    copied: 'Message Copied!',
    openTelegram: 'Open Telegram ({{handle}})',
    showPreview: 'Show message text preview',
    hidePreview: 'Hide message preview',
    telegramNotePrefix:
      'Note: Telegram does not support pre-filled messages via public links. Click',
    telegramNoteStrong: 'Copy for Telegram',
    telegramNoteMiddle: 'and paste the message into the chat with',
    previewTitle: 'Formatted Message Preview',
    copyText: 'Copy text',
    copiedToast:
      'Order message copied. Paste it into the Telegram chat @miuzuka_kiyotaka.',
    copyFailToast:
      'Automatic copy failed. Open the message preview and copy it manually.',
  },
  whyChoose: {
    kicker: 'Why Choose HK-Z LAB',
    heading: 'A Laboratory Approach to Android Modification',
    description:
      'Every device is handled methodically with initial diagnostics, transparent estimates, and live remote execution you can monitor.',
    imageAlt:
      'Remote Android modification workstation with dark laptop and connected smartphone',
    imageFallback: 'AnyDesk & RustDesk Remote Session',
    caption: 'Direct Remote Session · Transparent Workflow',
    items: [
      {
        number: '01',
        title: 'Professional Service',
        description:
          'Android modifications executed with a structured, technical approach.',
      },
      {
        number: '02',
        title: 'Remote Assistance',
        description:
          'Convenient service via AnyDesk and RustDesk with no need to ship your device.',
      },
      {
        number: '03',
        title: 'Free Initial Diagnosis',
        description:
          'Complimentary consultation and initial software check before you commit.',
      },
      {
        number: '04',
        title: 'Transparent Pricing',
        description:
          'Clear cost estimates presented upfront and confirmed by our admin before work starts.',
      },
      {
        number: '05',
        title: 'Technical Support',
        description:
          'Dedicated assistance for Android modification and software recovery needs.',
      },
    ],
  },
  process: {
    kicker: 'Working Process',
    heading: 'Structured Remote Workflow',
    description:
      'Select any step to inspect the process from request submission to final device verification.',
    stepPrefix: 'Step {{num}}',
    detailPrefix: 'Stage {{num}} · {{title}}',
    steps: [
      {
        step: 1,
        number: '01',
        title: 'Submit Request',
        description:
          'Share your device specifications, required services, and current issue.',
        detail:
          'Structured details help speed up device compatibility verification.',
      },
      {
        step: 2,
        number: '02',
        title: 'Initial Diagnosis',
        description:
          'Our admin checks your software condition and Bootloader status.',
        detail:
          'This stage is completely free to ensure the safest technical plan.',
      },
      {
        step: 3,
        number: '03',
        title: 'Price Confirmation',
        description:
          'Estimates and final pricing are transparently confirmed before starting.',
        detail:
          'No hidden fees. Work begins only after both sides confirm.',
      },
      {
        step: 4,
        number: '04',
        title: 'Remote Connection',
        description:
          'Connect via AnyDesk or RustDesk using your PC or laptop.',
        detail:
          'Make sure you have a stable internet connection and a reliable USB data cable.',
      },
      {
        step: 5,
        number: '05',
        title: 'Service Execution',
        description:
          'Modification, flashing, or software repair is carried out step by step.',
        detail:
          'You can watch the entire procedure live directly on your screen.',
      },
      {
        step: 6,
        number: '06',
        title: 'Final Verification',
        description:
          'Final result inspection, boot stability test, and customer sign-off.',
        detail:
          'The session concludes once core functions and requested modifications are verified.',
      },
    ],
  },
  faq: {
    kicker: 'Frequently Asked Questions',
    heading: 'Frequently Asked Questions',
    description:
      'Key details about device compatibility, technical risks, and remote service sessions at HK-Z LAB.',
    items: [
      {
        question: 'Are services performed remotely?',
        answer:
          'Yes. All HK-Z LAB services are carried out remotely via AnyDesk or RustDesk with live guidance during the session. You do not need to ship your device.',
      },
      {
        question: 'Do I need a PC or laptop?',
        answer:
          'Flashing, Bootloader unlocking, custom Recovery installation, rooting, and bootloop recovery generally require a Windows PC or laptop and a reliable USB data cable. For initial consultation only, a smartphone is enough.',
      },
      {
        question: 'Are all Android models supported?',
        answer:
          'Bootloader unlock, custom Recovery, and firmware support vary by model and chipset. We check your device compatibility during the initial diagnosis before any work is approved.',
      },
      {
        question: 'Does rooting void my warranty?',
        answer:
          'Bootloader unlocking and rooting typically affect official manufacturer warranty policies. Some banking or security apps may also detect system modifications. We explain all risks beforehand.',
      },
      {
        question: 'Will my data be erased during flashing?',
        answer:
          'Unlocking the Bootloader, clean flashing a Custom ROM, and certain Stock ROM flashes can wipe internal storage. Please back up important files beforehand whenever your device is still accessible.',
      },
      {
        question: 'Is initial consultation free?',
        answer:
          'Yes. Initial Diagnosis and consultation are completely free with no obligation to book a service. Simply share your brand, model, Android version, and issue.',
      },
      {
        question: 'What if my phone is stuck in a bootloop?',
        answer:
          'Let us know when the bootloop began, the last change made (such as an update or module), and whether the device still enters Recovery or Fastboot mode. As long as there is no hardware damage, software recovery can usually be attempted.',
      },
      {
        question: 'How long does the process take?',
        answer:
          'Duration depends on the selected service, internet speed for downloading firmware, and device state. Straightforward jobs like rooting or debloating are much faster than large firmware reinstalls or softbrick recovery.',
      },
      {
        question: 'Do catalog prices cover everything?',
        answer:
          'Catalog prices represent estimated labor fees. For complex cases, services marked (+), or Port ROM (By Quotation), final pricing will be confirmed by our admin before the session begins.',
      },
    ],
  },
  contact: {
    kicker: 'HK-Z LAB · ANDROID MODIFICATION & REPAIR',
    tagline: 'Modify. Optimize. Restore.',
    description:
      'Contact HK-Z LAB admin directly for free consultation and initial diagnosis, or submit the service request form for a faster estimate.',
    whatsappLabel: 'WhatsApp',
    telegramLabel: 'Telegram',
    requestCta: 'Request Service',
    chatWhatsApp: 'Chat WhatsApp',
    telegramContact: 'Telegram Contact',
    quickWaMessage:
      'Hello HK-Z LAB! I would like to consult about Android Modification & Repair services.',
  },
  footer: {
    copyright: 'HK-Z LAB © 2026',
    subtitle: 'Android Modification & Repair.',
    tagline: 'Modify. Optimize. Restore.',
    remoteInfo: 'Remote Service — AnyDesk / RustDesk.',
    navAriaLabel: 'Footer navigation',
    disclaimer:
      'All services are performed with customer authorization. Service outcomes depend on device compatibility, firmware availability, and device condition.',
  },
  floating: {
    whatsappAria: 'Chat WhatsApp HK-Z LAB',
    whatsappAriaMobile: 'Chat WhatsApp',
    whatsappLabel: 'WhatsApp',
    requestService: 'Request Service',
    quickWaMessage:
      'Hello HK-Z LAB! I would like to consult about Android Modification & Repair services.',
  },
  toast: {
    closeAria: 'Close notification',
  },
  message: {
    greeting: 'Hello HK-Z LAB!',
    intro: 'I would like to request an Android service.',
    deviceHeader: '[ DEVICE INFORMATION ]',
    brand: 'Brand',
    model: 'Model',
    codename: 'Codename',
    androidVersion: 'Android Version',
    currentRom: 'Current ROM',
    chipset: 'Chipset',
    serviceHeader: '[ SERVICE REQUEST ]',
    noService: '- No services selected yet',
    conditionHeader: '[ DEVICE CONDITION ]',
    status: 'Status',
    homescreen: 'Boot to Homescreen',
    recovery: 'Enter Recovery',
    fastboot: 'Enter Fastboot',
    bootloader: 'Bootloader',
    rootStatus: 'Root Status',
    problemHeader: '[ PROBLEM DESCRIPTION ]',
    sinceWhen: 'Since when',
    alreadyTried: 'Already tried',
    additionalDetails: 'Additional details',
    methodHeader: '[ PREFERRED METHOD ]',
    customerHeader: '[ CUSTOMER INFORMATION ]',
    name: 'Name',
    customerFallback: 'Customer',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    schedule: 'Schedule',
    notes: 'Notes',
    photoAttachments: 'Photo Attachments',
    photoAttachmentsValue: '{{count}} file(s) selected (will send manually in chat)',
    priceHeader: '[ PRICE ESTIMATION ]',
    estimatedTotal: 'Estimated Total',
    priceStatus: 'Price Status',
    closing:
      'I would like to consult and proceed with this service through HK-Z LAB.',
    thanks: 'Thank you!',
  },
};
