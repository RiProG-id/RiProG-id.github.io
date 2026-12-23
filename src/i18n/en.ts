import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    title: 'HK-Z LAB — Android Technical Consultation',
    description:
      'Direct Android technical consultation and remote software assistance. Start a guided consultation with HK-Z LAB for troubleshooting, modification, firmware, and Custom ROM guidance.',
    ogDescription:
      'Modify. Optimize. Restore. Start a guided Android technical consultation with HK-Z LAB via AnyDesk or RustDesk.',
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
    about: 'About',
    info: 'Service Info',
    guide: 'Remote Guide',
    faq: 'FAQ',
    terms: 'Terms',
    backHome: 'Back to Home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    kicker: 'HK-Z LAB · Android Modification & Repair',
    headline: 'Direct Android Technical Consultation.',
    tagline: 'Modify. Optimize. Restore.',
    description:
      'No catalogs or confusing technical forms. Tell us what is happening with your Android device through a short guided chat, get a clear direction and cost estimate, then continue directly with a technician.',
    startCta: 'Start Consultation',
    meta1: 'Guided Consultation Assistant',
    meta2: 'Remote via AnyDesk / RustDesk',
    meta3: 'Free Initial Diagnosis',
    imageAlt:
      'Macro studio view of a modern Android smartphone motherboard and precision tools at HK-Z LAB',
    imageFallback: 'HK-Z LAB Remote Software Laboratory',
    captionLeft: 'AnyDesk · RustDesk',
    captionRight: 'Remote Software Laboratory',
  },
  chat: {
    modalAria: 'HK-Z LAB Consultation Chat',
    assistantName: 'HK-Z LAB Assistant',
    assistantSubtitle: 'Guided consultation · No external AI',
    stepLabel: 'Step {{current}} of {{total}}',
    back: 'Back',
    next: 'Next',
    skip: 'Skip',
    edit: 'Edit',
    restart: 'Restart',
    close: 'Close',
    skippedValue: 'Skipped',
    optionalTag: 'Optional',
    requiredValidation: 'Please share a brief answer or choose an option to continue.',
    devicePlaceholder: 'Example: Xiaomi Redmi Note 10 Pro, Samsung A54',
    namePlaceholder: 'Your name or nickname',
    androidPlaceholder: 'Example: Android 14 / HyperOS / One UI 6',
    goalPlaceholder: 'Or describe your issue or goal in your own words...',
    conditionPlaceholder: 'Or describe how the phone behaves right now...',
    issuePlaceholder: 'Describe briefly what happened or what you want to achieve...',
    priorActionsPlaceholder: 'Example: Restarted, wiped cache, installed a module, nothing yet...',
    notesPlaceholder: 'Preferred schedule, extra context, or questions for the technician...',
    greeting1:
      'Hi, welcome to HK-Z LAB. I am the guided consultation assistant — I will ask a few short questions so our technician understands your phone before we talk.',
    greeting2:
      'No need to know technical service names. Just tell me what is going on or pick the closest option below.',
    prompts: {
      goal: 'What brings you here today?',
      name: 'Before we go further, what should we call you? You can skip this if you prefer.',
      device: 'What brand and model is your Android phone?',
      androidVersion:
        'Do you happen to know the current Android version or ROM (e.g. HyperOS, One UI, LineageOS)? Totally fine to skip if unsure.',
      condition: 'How is the phone behaving right now?',
      issueDetail: {
        repair: 'Could you briefly share what happened or what symptoms you see?',
        root: 'What kind of setup or adjustment are you aiming for?',
        ubl_flash: 'Which firmware or bootloader step do you need help with?',
        custom_rom: 'Are you looking to install a Custom ROM for the first time or update an existing one?',
        optimize: 'What bothers you most right now — preinstalled bloatware, sluggish performance, or both?',
        consult: 'Tell me a little about what you are experiencing or thinking about doing.',
      },
      priorActions:
        'Have you already tried anything on the phone, or was something changed right before this started? (Optional)',
      remoteMethod:
        'All HK-Z LAB work is done remotely. Which option works best on your side?',
      notes:
        'Any extra notes, preferred time, or questions for our technician? (Optional — please never share passwords, OTP codes, or PINs.)',
      summary:
        'Thank you — here is your consultation summary along with our initial direction and estimate. You can review everything, send it straight to WhatsApp, or copy it for Telegram.',
    },
    acks: {
      goal: {
        repair: 'Got it — let us check what happened so we can look at the safest recovery direction.',
        root: 'Understood. Let us gather a quick picture of your device to check compatibility.',
        ubl_flash: 'Sounds good. A few quick details will help our technician prepare the right steps.',
        custom_rom: 'Nice — let us note your device details first so we can check ROM compatibility.',
        optimize: 'Got it. Cleaning up background apps and tuning the system can help daily responsiveness.',
        consult: 'No problem at all. Let us walk through a few quick details for your initial consultation.',
      },
      nameWithVal: 'Nice to meet you, {{name}}.',
      nameSkipped: 'No problem — we can continue without a name.',
      device: 'Noted: {{device}}.',
      androidWithVal: 'Thanks, noted system info: {{value}}.',
      androidSkipped: 'No worries — our technician can check that during the initial review.',
      condition: {
        normal: 'Good to know the device still boots normally.',
        bootloop: 'Understood — bootloop issues need careful inspection before choosing a recovery step.',
        stuck_logo: 'Got it — being stuck on the logo usually points to a boot or software fault.',
        stuck_mode: 'Noted. Being stuck in Fastboot or Recovery helps narrow down the diagnosis.',
        softbrick: 'Understood — we will review software recovery options carefully first.',
        system_error: 'Noted — crashes or module conflicts are usually traceable once reviewed.',
        unknown: 'Totally fine — our technician can help check the exact condition first.',
      },
      conditionCustom: 'Thanks for sharing that condition.',
      issueDetail: 'Got it, I have added that detail to your summary.',
      priorActionsWithVal: 'Thanks — knowing what has already been tried saves time during diagnosis.',
      priorActionsSkipped: 'Understood, we will leave that open for the technician.',
      remoteMethod: {
        anydesk: 'AnyDesk is a great fit for direct remote sessions.',
        rustdesk: 'RustDesk works well too — lightweight and encrypted.',
        remote_flexible: 'Flexible remote access noted — we will confirm the best app with you.',
        consultation_first: 'That is completely fine — we can start with a free consultation before anything else.',
      },
      notesWithVal: 'Added your note for the technician.',
      notesSkipped: 'All set — putting together your summary now.',
    },
    goalOptions: [
      {
        id: 'repair',
        label: 'Stuck, bootloop, or software problem',
        desc: 'Won’t boot normally, keeps restarting, or crashes',
      },
      {
        id: 'root',
        label: 'Root or add system modules',
        desc: 'Magisk, KernelSU, or custom tweaks',
      },
      {
        id: 'ubl_flash',
        label: 'Unlock bootloader or flash firmware',
        desc: 'Stock ROM, custom recovery, or firmware update',
      },
      {
        id: 'custom_rom',
        label: 'Install or update a Custom ROM',
        desc: 'Switch to or update a custom Android ROM',
      },
      {
        id: 'optimize',
        label: 'Phone feels slow or full of bloatware',
        desc: 'Debloat apps and tune performance',
      },
      {
        id: 'consult',
        label: 'Not sure yet — I just want to ask',
        desc: 'Free initial check and guidance',
      },
    ],
    goalLabels: {
      repair: 'Troubleshooting / Software Recovery',
      root: 'Root & System Modification',
      ubl_flash: 'Bootloader Unlock / Flashing',
      custom_rom: 'Custom ROM Installation / Update',
      optimize: 'System Cleanup & Optimization',
      consult: 'General Consultation',
    },
    conditionOptions: [
      { id: 'normal', label: 'Boots normally & can be used' },
      { id: 'bootloop', label: 'Bootloop (keeps restarting)' },
      { id: 'stuck_logo', label: 'Stuck on brand logo' },
      { id: 'stuck_mode', label: 'Stuck in Fastboot / Recovery' },
      { id: 'softbrick', label: 'Softbrick / failed flashing' },
      { id: 'system_error', label: 'System errors / app crashes' },
      { id: 'unknown', label: 'Not sure / won’t respond' },
    ],
    conditionLabels: {
      normal: 'Boots normally',
      bootloop: 'Bootloop (keeps restarting)',
      stuck_logo: 'Stuck on logo',
      stuck_mode: 'Stuck in Fastboot / Recovery',
      softbrick: 'Softbrick / failed flash',
      system_error: 'System error / crashes',
      unknown: 'Needs inspection',
    },
    detailChips: {
      repair: [
        'Happened after system update',
        'Happened after installing a module',
        'Failed during flashing',
        'Random crashes / errors',
      ],
      root: [
        'Magisk root',
        'KernelSU root',
        'Install a module',
        'Not sure which method fits',
      ],
      ubl_flash: [
        'Unlock Bootloader',
        'Reinstall Stock ROM',
        'Install Custom Recovery (TWRP / OrangeFox)',
        'Update firmware',
      ],
      custom_rom: [
        'First-time Custom ROM install',
        'Update existing Custom ROM',
        'Not sure which ROM is compatible',
      ],
      optimize: [
        'Remove bloatware apps',
        'Performance & battery tuning',
        'Both debloat and tuning',
      ],
      consult: [
        'Check device compatibility',
        'Ask about risks & backup',
        'Compare safe options',
      ],
    },
    priorActionChips: [
      'Nothing tried yet',
      'Forced restart / wiped cache',
      'Installed a module or root app',
      'Tried flashing firmware',
    ],
    remoteOptions: [
      {
        id: 'anydesk',
        label: 'AnyDesk',
        desc: 'PC / laptop ready with AnyDesk',
      },
      {
        id: 'rustdesk',
        label: 'RustDesk',
        desc: 'PC / laptop ready with RustDesk',
      },
      {
        id: 'remote_flexible',
        label: 'Remote assistance (flexible)',
        desc: 'Have a PC, flexible on the app',
      },
      {
        id: 'consultation_first',
        label: 'Consultation first',
        desc: 'Just checking options before preparing a PC',
      },
    ],
    remoteLabels: {
      anydesk: 'AnyDesk (PC / laptop ready)',
      rustdesk: 'RustDesk (PC / laptop ready)',
      remote_flexible: 'Remote assistance (flexible platform)',
      consultation_first: 'Consultation first',
    },
    estimateFreeLabel: 'FREE (Initial Diagnosis)',
    estimateStartingFormat: 'From {{total}}',
    estimateStatus: {
      diagnosis: 'Free initial check — no obligation to proceed',
      estimated: 'Estimated baseline — pending compatibility & technician review',
      minimum: 'Minimum estimate — final cost depends on device condition',
    },
    priceWarning:
      'Cost estimates are not final prices. Final pricing is determined after inspecting your device condition and confirmation from an HK-Z Lab technician.',
    directions: {
      bootloop_recovery: {
        title: 'Initial diagnosis & bootloop recovery review',
        explanation:
          'We will first check whether the phone can still enter Fastboot or Recovery and review the last change made before deciding the safest recovery path.',
        nextNote: 'Do not guarantee results before confirming whether the fault is software-only.',
      },
      software_recovery: {
        title: 'Initial diagnosis & software recovery review',
        explanation:
          'Our technician will review your device state, firmware availability, and PC connection readiness before recommending a recovery procedure.',
        nextNote: 'Some recovery steps may erase internal storage depending on device condition.',
      },
      software_troubleshoot: {
        title: 'Software troubleshooting & conflict review',
        explanation:
          'We will inspect system errors, app crashes, or module conflicts remotely to identify the cleanest fix without unnecessary resets.',
        nextNote: 'Final scope is confirmed after reviewing your exact error symptoms.',
      },
      root_magisk: {
        title: 'Magisk root compatibility & setup review',
        explanation:
          'We will verify bootloader status and firmware availability first to ensure the rooting flow matches your exact build.',
        nextNote: 'Note that unlocking the bootloader or rooting may affect warranty and banking apps.',
      },
      root_kernelsu: {
        title: 'KernelSU compatibility & setup review',
        explanation:
          'Because KernelSU depends on supported kernel versions, our technician will verify device compatibility before proceeding.',
        nextNote: 'If your kernel is unsupported, we will discuss safe alternatives first.',
      },
      module_install: {
        title: 'Module compatibility & installation review',
        explanation:
          'We will check module compatibility with your Android version and root setup before applying changes to reduce bootloop risk.',
        nextNote: 'Backup important data before modifying system modules.',
      },
      root_general: {
        title: 'Root method recommendation & compatibility check',
        explanation:
          'Our technician will review your model and Android version to suggest the most suitable root method (for example Magisk or KernelSU).',
        nextNote: 'We explain bootloader, warranty, and app detection considerations upfront.',
      },
      ubl_assist: {
        title: 'Bootloader unlock guidance & eligibility check',
        explanation:
          'Each brand has its own bootloader unlock rules and waiting periods. We will check your model’s procedure before starting.',
        nextNote: 'Unlocking a bootloader typically wipes internal storage.',
      },
      stock_flash: {
        title: 'Official firmware flashing review',
        explanation:
          'We will match your exact region and build before performing a clean firmware reinstall.',
        nextNote: 'Back up important files beforehand whenever the device is still accessible.',
      },
      custom_recovery: {
        title: 'Custom Recovery compatibility & flashing review',
        explanation:
          'We will verify whether a stable Recovery build (such as TWRP or OrangeFox) is available for your exact codename.',
        nextNote: 'Requires an unlocked bootloader on most Android devices.',
      },
      firmware_update: {
        title: 'Firmware / vendor update review',
        explanation:
          'We will check the correct regional firmware version so the update matches your installed system cleanly.',
        nextNote: 'Device compatibility is confirmed before any flashing step begins.',
      },
      ubl_flash_general: {
        title: 'Bootloader & firmware consultation',
        explanation:
          'Our technician will review your phone model and current status to confirm the safest flashing or unlock path.',
        nextNote: 'No changes are made until you approve the plan and final cost.',
      },
      custom_rom_install: {
        title: 'Custom ROM compatibility & installation review',
        explanation:
          'We will confirm bootloader status, ROM availability for your codename, and backup needs before starting a clean flash.',
        nextNote: 'Clean flashing a Custom ROM usually wipes internal data.',
      },
      custom_rom_update: {
        title: 'Custom ROM update review',
        explanation:
          'We will check your current ROM build and update instructions to keep your setup as smooth as possible.',
        nextNote: 'Final procedure depends on whether a dirty or clean flash is required.',
      },
      optimize_debloat: {
        title: 'Safe system debloat review',
        explanation:
          'We will review preinstalled apps and background services that can be safely trimmed without breaking core system functions.',
        nextNote: 'Tailored to your device ROM and daily usage needs.',
      },
      optimize_system: {
        title: 'System optimization & tuning review',
        explanation:
          'Our technician will check your current ROM, RAM, and battery behavior to recommend sensible tuning adjustments.',
        nextNote: 'Results vary by hardware age, chipset, and installed apps.',
      },
      optimize_both: {
        title: 'Combined debloat & optimization review',
        explanation:
          'Removing unnecessary background apps alongside measured system tuning can help improve everyday responsiveness.',
        nextNote: 'No risky tweaks are applied without explaining them first.',
      },
      initial_diagnosis: {
        title: 'Free initial diagnosis & consultation',
        explanation:
          'Since your request needs a closer look, our technician will review your device details first and share realistic options before any work or cost applies.',
        nextNote: 'There is no obligation to book a service after the initial consultation.',
      },
    },
    summary: {
      heading: 'Consultation Summary',
      subtitle: 'Review your details before sending them to an HK-Z LAB technician.',
      directionLabel: 'Initial Direction',
      estimateLabel: 'Estimated Cost',
      nameLabel: 'Name',
      deviceLabel: 'Device',
      androidLabel: 'Android / ROM',
      goalLabel: 'Need',
      conditionLabel: 'Condition',
      issueLabel: 'Details',
      priorActionsLabel: 'Previous Steps',
      remoteLabel: 'Remote Option',
      notesLabel: 'Additional Notes',
      sendWhatsApp: 'Send Summary via WhatsApp',
      copyTelegram: 'Copy for Telegram',
      copiedBtn: 'Summary Copied',
      openTelegram: 'Open Telegram ({{handle}})',
      telegramHint:
        'Telegram public links do not pre-fill text automatically — click Copy for Telegram, then paste into chat.',
      restartBtn: 'Restart Consultation',
      copiedToast: 'Consultation summary copied. Paste it into Telegram {{handle}}.',
      copyFailToast: 'Could not copy automatically. Open the preview to copy manually.',
      previewToggleShow: 'Preview formatted summary text',
      previewToggleHide: 'Hide text preview',
      localNotice:
        'This summary is prepared locally in your browser. Nothing is sent until you choose WhatsApp or copy it for Telegram.',
    },
    privacyNote: 'Never enter passwords, OTP codes, screen PINs, or private account keys.',
    message: {
      greeting: 'Hello HK-Z LAB!',
      intro: 'I just completed the consultation chat and would like to speak with a technician.',
      detailsHeader: '[ CONSULTATION DETAILS ]',
      name: 'Name',
      device: 'Device',
      androidVersion: 'Android / ROM',
      goal: 'Main Goal',
      condition: 'Device Condition',
      issueDetail: 'Issue / Request',
      priorActions: 'Previous Actions',
      remoteMethod: 'Remote Option',
      notes: 'Additional Notes',
      estimateHeader: '[ INITIAL ESTIMATE ]',
      direction: 'Suggested Direction',
      estimate: 'Estimated Cost',
      warningLabel: 'Notice',
      closing: 'Please confirm compatibility, risks, and final pricing when available. Thank you!',
    },
  },
  pages: {
    ctaPrompt: 'Ready to talk through your device?',
    ctaButton: 'Start Consultation',
    about: {
      kicker: 'About HK-Z LAB',
      heading: 'A Consultation-First Android Software Laboratory',
      lead: 'HK-Z LAB helps Android users diagnose software issues, plan safe modifications, and restore devices remotely — without guesswork or confusing service menus.',
      imageAlt:
        'Remote Android modification workstation with dark laptop and connected smartphone',
      imageFallback: 'AnyDesk & RustDesk Remote Session',
      caption: 'Direct Remote Assistance · Transparent Guidance',
      principlesHeading: 'How We Approach Every Device',
      principles: [
        {
          number: '01',
          title: 'Diagnosis Before Action',
          description:
            'Every phone and chipset behaves differently. We review your device condition and compatibility before proposing any technical step.',
        },
        {
          number: '02',
          title: 'Remote & Convenient',
          description:
            'Work is carried out live via AnyDesk or RustDesk so you can observe every step directly from your screen without shipping your phone.',
        },
        {
          number: '03',
          title: 'Plain Language First',
          description:
            'You never need to know technical service names upfront. Describe what your phone is doing, and we translate it into safe options.',
        },
        {
          number: '04',
          title: 'Honest Cost Estimates',
          description:
            'Estimates are always framed transparently as estimates — final pricing is confirmed only after technician review.',
        },
        {
          number: '05',
          title: 'Informed Consent',
          description:
            'Risks such as warranty impact, banking app detection, or potential data wipes are explained clearly before execution begins.',
        },
      ],
    },
    info: {
      kicker: 'Service Information',
      heading: 'What Our Technicians Help With',
      lead: 'Instead of browsing a static price list, start a consultation and we will match your situation to the safest technical direction.',
      noteNoCatalog:
        'HK-Z LAB does not operate as a self-service store. Scope, feasibility, and final costs are always confirmed after reviewing your device.',
      domainsHeading: 'Areas of Technical Assistance',
      domains: [
        {
          title: 'Software Troubleshooting & Recovery',
          summary:
            'Investigation and recovery guidance for devices experiencing software errors, crashes, bootloops, stuck logos, or failed flashing.',
          examples: 'Bootloop review · Fastboot/Recovery checks · Softbrick recovery planning',
        },
        {
          title: 'Root & System Modification',
          summary:
            'Structured compatibility checks and setup guidance for users who need advanced system access or verified modules.',
          examples: 'Magisk & KernelSU compatibility · Module checks · Safe tweaks',
        },
        {
          title: 'Bootloader & Official Firmware',
          summary:
            'Step-by-step remote assistance for official bootloader unlock flows, firmware updates, custom recovery setup, or stock firmware reinstalls.',
          examples: 'Unlock procedure guidance · Regional firmware matching · Recovery setup',
        },
        {
          title: 'Custom ROM & Optimization',
          summary:
            'Support for compatible Custom ROM installations and updates, plus measured system cleanup for sluggish daily performance.',
          examples: 'ROM compatibility review · Bloatware cleanup · System tuning',
        },
      ],
      processHeading: 'How Consultation Works',
      processLead: 'From your first message to final verification, every step stays transparent.',
      steps: [
        {
          step: 1,
          number: '01',
          title: 'Guided Consultation',
          description: 'Share your device details, symptoms, and goals through the consultation chat.',
          detail: 'Takes less than two minutes and skips irrelevant questions automatically.',
        },
        {
          step: 2,
          number: '02',
          title: 'Technician Review',
          description: 'Send your summary via WhatsApp or Telegram for a free initial compatibility check.',
          detail: 'We explain realistic options and technical prerequisites clearly.',
        },
        {
          step: 3,
          number: '03',
          title: 'Risk & Price Confirmation',
          description: 'Data wipe risks, warranty impact, and final pricing are confirmed before anything starts.',
          detail: 'No hidden charges and zero obligation to proceed.',
        },
        {
          step: 4,
          number: '04',
          title: 'Remote Session',
          description: 'Connect via AnyDesk or RustDesk using your PC or laptop while watching live.',
          detail: 'You stay in control of the session from start to finish.',
        },
        {
          step: 5,
          number: '05',
          title: 'Execution & Checks',
          description: 'Agreed software steps are performed carefully and verified for boot stability.',
          detail: 'Core device functions are reviewed before closing the session.',
        },
      ],
    },
    guide: {
      kicker: 'Remote Service Guide',
      heading: 'Preparing for a Remote Session',
      lead: 'A smooth remote session starts with a few simple preparations on your end.',
      steps: [
        {
          number: '01',
          title: 'Prepare a Windows PC or Laptop',
          description:
            'Most flashing, recovery, unlock, and root procedures require a Windows PC or laptop. For consultation alone, a phone is completely fine.',
        },
        {
          number: '02',
          title: 'Use a Reliable USB Data Cable',
          description:
            'Avoid charging-only or loose cables. A stable data cable prevents unexpected disconnects during critical steps.',
        },
        {
          number: '03',
          title: 'Install AnyDesk or RustDesk',
          description:
            'Download your preferred remote app ahead of time once a session schedule is confirmed with the technician.',
        },
        {
          number: '04',
          title: 'Back Up Important Files',
          description:
            'Whenever the device still turns on, back up photos, chats, and personal data before unlocking, clean flashing, or major repairs.',
        },
        {
          number: '05',
          title: 'Ensure Battery & Stable Internet',
          description:
            'Keep the phone charged (ideally above 50%) and use a steady internet connection for downloading required official files.',
        },
      ],
      safetyHeading: 'Privacy & Safety Reminders',
      safetyItems: [
        'Never share account passwords, OTP verification codes, or screen lock PINs in chat.',
        'Keep the remote window open so you can monitor every action live and disconnect at any time.',
        'Follow button-combination prompts (Fastboot / Recovery) carefully when guided by the technician.',
      ],
    },
    faq: {
      kicker: 'FAQ',
      heading: 'Frequently Asked Questions',
      lead: 'Straight answers about how HK-Z LAB consultations, compatibility checks, and remote sessions work.',
      items: [
        {
          question: 'Does this website use AI or send my answers to a server?',
          answer:
            'No. The consultation assistant runs completely locally in your browser using predefined guided logic. Nothing is sent anywhere until you choose to send your summary via WhatsApp or copy it for Telegram.',
        },
        {
          question: 'How do I know which service or technical term I need?',
          answer:
            'You do not need to know any technical names. Start a consultation, describe what your phone is doing in plain language, and our technician will review the best path with you.',
        },
        {
          question: 'Are the prices shown in the chat final quotes?',
          answer:
            'No. Any amount shown inside the consultation summary is strictly an estimate. Final pricing is determined after inspecting your device condition and confirmation from an HK-Z LAB technician.',
        },
        {
          question: 'Are all services performed remotely?',
          answer:
            'Yes. Assistance is provided remotely via AnyDesk or RustDesk so you never have to ship your phone.',
        },
        {
          question: 'Do I always need a PC or laptop?',
          answer:
            'Initial consultation can be done from a smartphone. Technical work such as flashing, unlocking, recovery, or rooting generally requires a Windows PC or laptop and a stable USB data cable.',
        },
        {
          question: 'Will my data be erased?',
          answer:
            'Unlocking a bootloader, clean flashing a Custom ROM, or certain Stock ROM recoveries can erase internal storage. Always back up important files beforehand when your device is still accessible.',
        },
        {
          question: 'Can rooting affect warranty or banking apps?',
          answer:
            'Yes, unlocking the bootloader and rooting commonly affect official warranty policies and may trigger security checks in some banking or payment apps. We review these risks before any work begins.',
        },
        {
          question: 'Can you guarantee my phone will be fixed or compatible?',
          answer:
            'No technician can honestly guarantee results or compatibility before checking the exact model, firmware availability, and whether the issue is software or hardware related. Initial review comes first.',
        },
        {
          question: 'How do I reach HK-Z LAB?',
          answer:
            'Click "Start Consultation" to complete the short guided chat. At the end, you will get ready-to-use WhatsApp and Telegram handoff options with your summary already prepared.',
        },
      ],
    },
    terms: {
      kicker: 'Terms & Conditions',
      heading: 'Consultation & Service Terms',
      lead: 'Clear expectations protect both you and your device throughout every remote session.',
      sections: [
        {
          title: '1. Estimates Are Not Final Offers',
          body: 'Any cost figure generated by the guided consultation assistant is an initial estimate only. Final pricing is confirmed directly by an HK-Z LAB technician after reviewing your exact device model, software condition, and technical complexity.',
        },
        {
          title: '2. No Guaranteed Outcomes Before Diagnosis',
          body: 'Software outcomes depend on device compatibility, bootloader policies, firmware availability, and whether underlying hardware is healthy. HK-Z LAB does not promise repair outcomes, compatibility, or final pricing prior to initial inspection.',
        },
        {
          title: '3. Customer Authorization & Data Responsibility',
          body: 'All remote procedures are executed only with the device owner’s explicit authorization. Certain software procedures may erase internal data; customers are strongly advised to back up important files beforehand whenever possible.',
        },
        {
          title: '4. Warranty & Third-Party App Policies',
          body: 'Bootloader unlocking, rooting, and custom firmware modifications may affect official manufacturer warranty coverage and trigger detection in banking, streaming, or security applications.',
        },
        {
          title: '5. Privacy & Credentials',
          body: 'Customers should never provide account passwords, OTP codes, banking PINs, or private security keys inside consultation messages or chat summaries.',
        },
        {
          title: '6. Local-Only Consultation Tool',
          body: 'The consultation chat runs statically in your browser without external AI APIs, backend storage, or tracking databases. Summaries are shared only when you actively send them through WhatsApp or Telegram.',
        },
      ],
    },
  },
  footer: {
    copyright: 'HK-Z LAB © 2026',
    subtitle: 'Android Technical Consultation.',
    tagline: 'Modify. Optimize. Restore.',
    remoteInfo: 'Remote Assistance — AnyDesk / RustDesk.',
    navAriaLabel: 'Footer navigation',
    disclaimer:
      'Estimates shown during consultation are not final quotes. All remote work requires customer authorization and initial technician review.',
  },
  toast: {
    closeAria: 'Close notification',
  },
};
