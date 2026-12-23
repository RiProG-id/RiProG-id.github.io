import type { TranslationDictionary } from './types';

export const id: TranslationDictionary = {
  meta: {
    title: 'HK-Z LAB — Konsultasi Teknis Android',
    description:
      'Konsultasi teknis Android dan pendampingan software remote secara langsung. Mulai konsultasi terpandu bersama HK-Z LAB untuk pemulihan kendala, modifikasi, firmware, dan Custom ROM.',
    ogDescription:
      'Modify. Optimize. Restore. Mulai konsultasi teknis Android terpandu bersama HK-Z LAB melalui AnyDesk atau RustDesk.',
  },
  langSwitcher: {
    ariaLabel: 'Pemilih bahasa',
    enLabel: 'EN',
    idLabel: 'ID',
    switchToEnTitle: 'Ubah bahasa ke English',
    switchToIdTitle: 'Ubah bahasa ke Bahasa Indonesia',
  },
  nav: {
    ariaLabel: 'Navigasi utama',
    about: 'Tentang',
    info: 'Info Layanan',
    guide: 'Panduan Remote',
    faq: 'FAQ',
    terms: 'Syarat',
    backHome: 'Kembali ke Beranda',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
  },
  hero: {
    kicker: 'HK-Z LAB · Modifikasi & Perbaikan Android',
    headline: 'Konsultasi Teknis Android Secara Langsung.',
    tagline: 'Modify. Optimize. Restore.',
    description:
      'Tanpa katalog layanan dan tanpa formulir panjang. Ceritakan kondisi perangkat Android Anda lewat obrolan terpandu yang singkat, dapatkan arahan serta estimasi awal, lalu lanjutkan langsung bersama teknisi kami.',
    startCta: 'Mulai Konsultasi',
    meta1: 'Asisten Konsultasi Terpandu',
    meta2: 'Remote via AnyDesk / RustDesk',
    meta3: 'Diagnosis Awal Gratis',
    imageAlt:
      'Foto makro studio motherboard smartphone Android modern dan peralatan presisi di HK-Z LAB',
    imageFallback: 'Laboratorium Software Remote HK-Z LAB',
    captionLeft: 'AnyDesk · RustDesk',
    captionRight: 'Laboratorium Software Remote',
  },
  chat: {
    modalAria: 'Obrolan Konsultasi HK-Z LAB',
    assistantName: 'Asisten HK-Z LAB',
    assistantSubtitle: 'Konsultasi terpandu · Berjalan lokal',
    stepLabel: 'Langkah {{current}} dari {{total}}',
    back: 'Kembali',
    next: 'Lanjut',
    skip: 'Lewati',
    edit: 'Ubah',
    restart: 'Ulangi',
    close: 'Tutup',
    skippedValue: 'Dilewati',
    optionalTag: 'Opsional',
    requiredValidation: 'Silakan pilih salah satu opsi atau tulis jawaban singkat untuk melanjutkan.',
    devicePlaceholder: 'Contoh: Xiaomi Redmi Note 10 Pro, Samsung A54',
    namePlaceholder: 'Nama atau panggilan Anda',
    androidPlaceholder: 'Contoh: Android 14 / HyperOS / One UI 6',
    goalPlaceholder: 'Atau ceritakan kendala maupun kebutuhan Anda sendiri...',
    conditionPlaceholder: 'Atau jelaskan bagaimana kondisi HP saat ini...',
    issuePlaceholder: 'Ceritakan singkat apa yang terjadi atau ingin dicapai...',
    priorActionsPlaceholder: 'Contoh: Restart paksa, wipe cache, pasang modul, belum coba apa pun...',
    notesPlaceholder: 'Jadwal yang diinginkan, catatan tambahan, atau pertanyaan untuk teknisi...',
    greeting1:
      'Halo, selamat datang di HK-Z LAB. Saya asisten konsultasi terpandu — saya akan menanyakan beberapa hal singkat agar teknisi kami memahami kondisi perangkat Anda.',
    greeting2:
      'Tidak perlu hafal istilah teknis. Cukup ceritakan apa yang sedang terjadi atau pilih opsi yang paling sesuai di bawah ini.',
    prompts: {
      goal: 'Ada kendala atau kebutuhan apa dengan perangkat Android Anda hari ini?',
      name: 'Sebelum lanjut, boleh tahu nama panggilan Anda? Langkah ini boleh dilewati.',
      device: 'Apa merek dan model HP Android Anda?',
      androidVersion:
        'Apakah tahu versi Android atau ROM yang sedang dipakai (misalnya HyperOS, One UI, LineageOS)? Tidak apa-apa jika dilewati.',
      condition: 'Bagaimana kondisi HP saat ini?',
      issueDetail: {
        repair: 'Boleh ceritakan singkat bagaimana awalnya atau gejala yang terlihat?',
        root: 'Pengaturan atau modifikasi seperti apa yang sedang Anda rencanakan?',
        ubl_flash: 'Langkah bootloader atau firmware apa yang sedang Anda butuhkan?',
        custom_rom: 'Apakah ingin pasang Custom ROM baru atau memperbarui yang sudah terpasang?',
        optimize: 'Apa yang paling mengganggu saat ini — aplikasi bawaan, performa terasa berat, atau keduanya?',
        consult: 'Ceritakan sedikit kondisi perangkat atau hal yang ingin Anda tanyakan.',
      },
      priorActions:
        'Apakah sebelumnya sudah mencoba tindakan tertentu, atau ada perubahan sebelum masalah muncul? (Opsional)',
      remoteMethod:
        'Seluruh pengerjaan HK-Z LAB dilakukan secara remote. Opsi mana yang tersedia di tempat Anda?',
      notes:
        'Ada informasi tambahan, perkiraan jadwal, atau pertanyaan lain untuk teknisi? (Opsional — jangan pernah tulis password, OTP, atau PIN.)',
      summary:
        'Terima kasih — berikut ringkasan konsultasi beserta arahan dan estimasi awal kami. Anda dapat meninjau semuanya, mengirim langsung ke WhatsApp, atau menyalinnya untuk Telegram.',
    },
    acks: {
      goal: {
        repair: 'Baik, mari kita catat detailnya agar teknisi dapat menentukan langkah pemulihan yang paling aman.',
        root: 'Dimengerti. Kita kumpulkan sedikit informasi perangkat untuk memastikan kompatibilitasnya.',
        ubl_flash: 'Siap. Beberapa detail singkat akan membantu teknisi menyiapkan langkah yang tepat.',
        custom_rom: 'Baik, kita catat detail perangkatnya terlebih dahulu untuk pengecekan kompatibilitas ROM.',
        optimize: 'Dimengerti. Membersihkan layanan latar dan penyesuaian sistem dapat membantu kenyamanan pemakaian harian.',
        consult: 'Tidak masalah sama sekali. Kita lanjutkan beberapa pertanyaan singkat untuk konsultasi awal Anda.',
      },
      nameWithVal: 'Salam kenal, {{name}}.',
      nameSkipped: 'Tidak masalah — kita lanjut tanpa mencantumkan nama.',
      device: 'Dicatat: {{device}}.',
      androidWithVal: 'Terima kasih, informasi sistem dicatat: {{value}}.',
      androidSkipped: 'Tidak apa-apa — teknisi dapat memeriksanya saat pengecekan awal.',
      condition: {
        normal: 'Bagus jika perangkat masih dapat menyala dan dipakai normal.',
        bootloop: 'Dimengerti — kondisi bootloop perlu diperiksa hati-hati sebelum menentukan tindakan.',
        stuck_logo: 'Baik — berhenti di logo umumnya mengarah pada kendala boot atau software.',
        stuck_mode: 'Dicatat. Informasi stuck di Fastboot atau Recovery sangat membantu diagnosis awal.',
        softbrick: 'Dimengerti — kami akan meninjau opsi pemulihan software secara bertahap.',
        system_error: 'Dicatat — error sistem atau konflik modul biasanya dapat ditelusuri saat sesi pemeriksaan.',
        unknown: 'Tidak masalah — teknisi kami akan membantu memeriksa kondisi pastinya terlebih dahulu.',
      },
      conditionCustom: 'Terima kasih, kondisi tersebut sudah saya catat.',
      issueDetail: 'Siap, detail tersebut sudah ditambahkan ke ringkasan Anda.',
      priorActionsWithVal: 'Terima kasih — riwayat tindakan sebelumnya membantu mempercepat pemeriksaan awal.',
      priorActionsSkipped: 'Baik, bagian tersebut kita kosongkan untuk ditinjau teknisi.',
      remoteMethod: {
        anydesk: 'AnyDesk sangat cocok untuk sesi remote langsung.',
        rustdesk: 'RustDesk juga pilihan yang ringan dan terenkripsi.',
        remote_flexible: 'Baik, aplikasi remote akan disesuaikan bersama teknisi.',
        consultation_first: 'Tentu saja boleh — kita bisa mulai dari konsultasi awal terlebih dahulu.',
      },
      notesWithVal: 'Catatan tambahan untuk teknisi sudah disimpan.',
      notesSkipped: 'Semuanya sudah lengkap — saya siapkan ringkasan konsultasi Anda.',
    },
    goalOptions: [
      {
        id: 'repair',
        label: 'HP stuck, bootloop, atau error software',
        desc: 'Gagal masuk sistem, restart terus, atau crash',
      },
      {
        id: 'root',
        label: 'Root atau pasang modul sistem',
        desc: 'Magisk, KernelSU, atau penyesuaian khusus',
      },
      {
        id: 'ubl_flash',
        label: 'Unlock bootloader atau flash firmware',
        desc: 'Stock ROM, custom recovery, atau update firmware',
      },
      {
        id: 'custom_rom',
        label: 'Pasang atau update Custom ROM',
        desc: 'Pindah atau perbarui ROM sesuai kompatibilitas',
      },
      {
        id: 'optimize',
        label: 'HP terasa berat atau banyak aplikasi bawaan',
        desc: 'Bersihkan bloatware dan optimasi harian',
      },
      {
        id: 'consult',
        label: 'Belum yakin — ingin tanya-tanya dulu',
        desc: 'Konsultasi awal gratis dan arahan aman',
      },
    ],
    goalLabels: {
      repair: 'Troubleshooting / Pemulihan Software',
      root: 'Root & Modifikasi Sistem',
      ubl_flash: 'Unlock Bootloader / Flashing',
      custom_rom: 'Instalasi / Update Custom ROM',
      optimize: 'Pembersihan & Optimasi Sistem',
      consult: 'Konsultasi Umum',
    },
    conditionOptions: [
      { id: 'normal', label: 'Masih menyala & dipakai normal' },
      { id: 'bootloop', label: 'Bootloop (restart berulang)' },
      { id: 'stuck_logo', label: 'Stuck di logo merek' },
      { id: 'stuck_mode', label: 'Stuck di Fastboot / Recovery' },
      { id: 'softbrick', label: 'Softbrick / gagal flashing' },
      { id: 'system_error', label: 'Error sistem / aplikasi crash' },
      { id: 'unknown', label: 'Belum yakin / tidak merespons' },
    ],
    conditionLabels: {
      normal: 'Menyala normal',
      bootloop: 'Bootloop (restart berulang)',
      stuck_logo: 'Stuck di logo',
      stuck_mode: 'Stuck di Fastboot / Recovery',
      softbrick: 'Softbrick / gagal flash',
      system_error: 'Error sistem / crash',
      unknown: 'Perlu pemeriksaan awal',
    },
    detailChips: {
      repair: [
        'Terjadi setelah update sistem',
        'Terjadi setelah pasang modul',
        'Gagal saat flashing',
        'Aplikasi / sistem sering crash',
      ],
      root: [
        'Root Magisk',
        'Root KernelSU',
        'Pasang modul tertentu',
        'Belum tahu metode yang cocok',
      ],
      ubl_flash: [
        'Unlock Bootloader',
        'Install ulang Stock ROM',
        'Pasang Custom Recovery (TWRP / OrangeFox)',
        'Update firmware',
      ],
      custom_rom: [
        'Pasang Custom ROM pertama kali',
        'Update Custom ROM yang sudah ada',
        'Belum tahu ROM yang kompatibel',
      ],
      optimize: [
        'Hapus aplikasi bawaan (debloat)',
        'Tuning performa & baterai',
        'Keduanya (debloat & optimasi)',
      ],
      consult: [
        'Cek kompatibilitas perangkat',
        'Tanya risiko & backup data',
        'Bandingkan opsi yang paling aman',
      ],
    },
    priorActionChips: [
      'Belum mencoba apa pun',
      'Restart paksa / wipe cache',
      'Sempat pasang modul atau root',
      'Sempat mencoba flash firmware',
    ],
    remoteOptions: [
      {
        id: 'anydesk',
        label: 'AnyDesk',
        desc: 'PC / laptop siap dengan AnyDesk',
      },
      {
        id: 'rustdesk',
        label: 'RustDesk',
        desc: 'PC / laptop siap dengan RustDesk',
      },
      {
        id: 'remote_flexible',
        label: 'Remote assistance (fleksibel)',
        desc: 'Ada PC, aplikasi bisa disesuaikan',
      },
      {
        id: 'consultation_first',
        label: 'Konsultasi dulu',
        desc: 'Ingin pastikan solusi sebelum menyiapkan PC',
      },
    ],
    remoteLabels: {
      anydesk: 'AnyDesk (PC / laptop siap)',
      rustdesk: 'RustDesk (PC / laptop siap)',
      remote_flexible: 'Remote assistance (platform fleksibel)',
      consultation_first: 'Konsultasi terlebih dahulu',
    },
    estimateFreeLabel: 'GRATIS (Diagnosis Awal)',
    estimateStartingFormat: 'Mulai {{total}}',
    estimateStatus: {
      diagnosis: 'Pemeriksaan awal gratis — tanpa kewajiban lanjut',
      estimated: 'Estimasi awal — menunggu cek kompatibilitas & konfirmasi teknisi',
      minimum: 'Estimasi minimum — biaya akhir bergantung pada kondisi perangkat',
    },
    priceWarning:
      'Estimasi biaya bukan harga final. Biaya akhir ditentukan setelah pemeriksaan kondisi perangkat dan konfirmasi teknisi HK-Z Lab.',
    directions: {
      bootloop_recovery: {
        title: 'Diagnosis awal & peninjauan pemulihan bootloop',
        explanation:
          'Kami akan memeriksa terlebih dahulu apakah perangkat masih dapat masuk Fastboot atau Recovery serta meninjau perubahan terakhir sebelum memilih langkah pemulihan paling aman.',
        nextNote: 'Hasil perbaikan tidak dapat dipastikan sebelum kendala dipastikan murni software.',
      },
      software_recovery: {
        title: 'Diagnosis awal & peninjauan pemulihan software',
        explanation:
          'Teknisi akan memeriksa kondisi perangkat, ketersediaan firmware, dan kesiapan koneksi PC sebelum menyarankan tindakan pemulihan.',
        nextNote: 'Sebagian langkah pemulihan dapat menghapus data internal tergantung kondisi perangkat.',
      },
      software_troubleshoot: {
        title: 'Pemeriksaan kendala software & konflik sistem',
        explanation:
          'Kami akan menelusuri error sistem, aplikasi crash, atau konflik modul secara remote agar penanganannya tepat sasaran.',
        nextNote: 'Cakupan tindakan final dikonfirmasi setelah gejala diperiksa bersama teknisi.',
      },
      root_magisk: {
        title: 'Pengecekan kompatibilitas & setup root Magisk',
        explanation:
          'Status bootloader serta kesesuaian firmware akan diperiksa terlebih dahulu agar proses berjalan sesuai versi sistem Anda.',
        nextNote: 'Unlock bootloader dan root umumnya dapat memengaruhi garansi dan beberapa aplikasi perbankan.',
      },
      root_kernelsu: {
        title: 'Pengecekan kompatibilitas & setup KernelSU',
        explanation:
          'Karena KernelSU bergantung pada dukungan versi kernel, teknisi akan memverifikasi kecocokan perangkat Anda terlebih dahulu.',
        nextNote: 'Jika kernel belum mendukung, kami akan membahas alternatif yang aman.',
      },
      module_install: {
        title: 'Pengecekan kompatibilitas & pemasangan modul',
        explanation:
          'Kecocokan modul dengan versi Android dan metode root Anda akan ditinjau dulu untuk mengurangi risiko bootloop.',
        nextNote: 'Disarankan mencadangkan data penting sebelum perubahan sistem.',
      },
      root_general: {
        title: 'Rekomendasi metode root & cek kompatibilitas',
        explanation:
          'Teknisi akan meninjau model dan versi Android Anda untuk menyarankan opsi root yang paling sesuai (misalnya Magisk atau KernelSU).',
        nextNote: 'Risiko garansi, data, dan deteksi aplikasi dijelaskan sebelum pengerjaan.',
      },
      ubl_assist: {
        title: 'Panduan Unlock Bootloader & cek prosedur merek',
        explanation:
          'Setiap merek memiliki ketentuan dan masa tunggu unlock bootloader sendiri. Prosedur model Anda akan diperiksa lebih dulu.',
        nextNote: 'Proses unlock bootloader umumnya menghapus seluruh data internal.',
      },
      stock_flash: {
        title: 'Peninjauan instalasi ulang firmware resmi',
        explanation:
          'Versi firmware dan wilayah perangkat akan dicocokkan terlebih dahulu sebelum dilakukan flashing ulang.',
        nextNote: 'Cadangkan data penting sebelumnya jika perangkat masih dapat diakses.',
      },
      custom_recovery: {
        title: 'Cek kompatibilitas & flashing Custom Recovery',
        explanation:
          'Kami akan memeriksa ketersediaan Recovery stabil (seperti TWRP atau OrangeFox) untuk codename perangkat Anda.',
        nextNote: 'Umumnya memerlukan bootloader yang sudah terbuka.',
      },
      firmware_update: {
        title: 'Peninjauan pembaruan firmware / vendor',
        explanation:
          'Kami akan memastikan file firmware sesuai wilayah perangkat agar pembaruan berjalan bersih dan kompatibel.',
        nextNote: 'Kecocokan file dikonfirmasi sebelum langkah flashing dimulai.',
      },
      ubl_flash_general: {
        title: 'Konsultasi bootloader & flashing firmware',
        explanation:
          'Teknisi akan meninjau model dan status perangkat Anda untuk menentukan jalur unlock atau flashing paling aman.',
        nextNote: 'Tidak ada tindakan yang dilakukan sebelum rencana dan biaya akhir Anda setujui.',
      },
      custom_rom_install: {
        title: 'Cek kompatibilitas & instalasi Custom ROM',
        explanation:
          'Status bootloader, ketersediaan ROM sesuai codename, dan kebutuhan backup akan ditinjau sebelum clean flash.',
        nextNote: 'Instalasi Custom ROM bersih umumnya menghapus data internal.',
      },
      custom_rom_update: {
        title: 'Peninjauan pembaruan Custom ROM',
        explanation:
          'Versi ROM saat ini dan panduan pembaruan akan diperiksa agar konfigurasi Anda tetap terjaga sebaik mungkin.',
        nextNote: 'Tahapan final menyesuaikan apakah diperlukan dirty flash atau clean flash.',
      },
      optimize_debloat: {
        title: 'Peninjauan debloat sistem yang aman',
        explanation:
          'Aplikasi bawaan dan layanan latar akan dipilih dengan hati-hati agar fungsi utama perangkat tetap berjalan normal.',
        nextNote: 'Disesuaikan dengan ROM serta kebutuhan penggunaan harian Anda.',
      },
      optimize_system: {
        title: 'Peninjauan optimasi & tuning sistem',
        explanation:
          'Teknisi akan melihat kondisi ROM, manajemen RAM, dan penggunaan daya untuk menyarankan penyesuaian yang wajar.',
        nextNote: 'Hasil sangat bergantung pada usia hardware, chipset, dan aplikasi yang terpasang.',
      },
      optimize_both: {
        title: 'Peninjauan debloat & optimasi sistem',
        explanation:
          'Mengurangi aplikasi latar yang tidak perlu sekaligus tuning terukur dapat membantu responsivitas pemakaian harian.',
        nextNote: 'Tidak ada tweak berisiko yang diterapkan tanpa persetujuan Anda.',
      },
      initial_diagnosis: {
        title: 'Diagnosis awal & konsultasi gratis',
        explanation:
          'Karena kendala perlu dilihat lebih dekat, teknisi kami akan meninjau informasi perangkat Anda terlebih dahulu sebelum menentukan langkah atau biaya.',
        nextNote: 'Tidak ada kewajiban memesan layanan setelah konsultasi awal.',
      },
    },
    summary: {
      heading: 'Ringkasan Konsultasi',
      subtitle: 'Periksa kembali detail di bawah sebelum dikirim ke teknisi HK-Z LAB.',
      directionLabel: 'Arahan Awal',
      estimateLabel: 'Estimasi Biaya',
      nameLabel: 'Nama',
      deviceLabel: 'Perangkat',
      androidLabel: 'Android / ROM',
      goalLabel: 'Kebutuhan',
      conditionLabel: 'Kondisi',
      issueLabel: 'Detail Kendala',
      priorActionsLabel: 'Tindakan Sebelumnya',
      remoteLabel: 'Metode Remote',
      notesLabel: 'Catatan Tambahan',
      sendWhatsApp: 'Kirim Ringkasan via WhatsApp',
      copyTelegram: 'Salin untuk Telegram',
      copiedBtn: 'Ringkasan Disalin',
      openTelegram: 'Buka Telegram ({{handle}})',
      telegramHint:
        'Link publik Telegram tidak mengisi teks otomatis — klik Salin untuk Telegram, lalu tempel (paste) ke chat.',
      restartBtn: 'Ulangi Konsultasi',
      copiedToast: 'Ringkasan konsultasi disalin. Tempel di chat Telegram {{handle}}.',
      copyFailToast: 'Gagal menyalin otomatis. Buka pratinjau teks untuk menyalin manual.',
      previewToggleShow: 'Lihat pratinjau teks ringkasan',
      previewToggleHide: 'Sembunyikan pratinjau teks',
      localNotice:
        'Ringkasan ini disusun secara lokal di browser Anda. Tidak ada data terkirim sebelum Anda membuka WhatsApp atau menyalinnya ke Telegram.',
    },
    privacyNote: 'Jangan pernah memasukkan password akun, kode OTP, PIN layar, atau kunci pribadi.',
    message: {
      greeting: 'Halo HK-Z LAB!',
      intro: 'Saya baru menyelesaikan konsultasi singkat dan ingin berdiskusi lebih lanjut dengan teknisi.',
      detailsHeader: '[ RINGKASAN KONSULTASI ]',
      name: 'Nama',
      device: 'Perangkat',
      androidVersion: 'Android / ROM',
      goal: 'Kebutuhan Utama',
      condition: 'Kondisi Perangkat',
      issueDetail: 'Kendala / Permintaan',
      priorActions: 'Tindakan Sebelumnya',
      remoteMethod: 'Opsi Remote',
      notes: 'Catatan Tambahan',
      estimateHeader: '[ ESTIMASI AWAL ]',
      direction: 'Arahan Awal',
      estimate: 'Estimasi Biaya',
      warningLabel: 'Peringatan',
      closing: 'Mohon konfirmasi kompatibilitas, risiko, dan biaya finalnya. Terima kasih!',
    },
  },
  pages: {
    ctaPrompt: 'Siap mendiskusikan kondisi perangkat Anda?',
    ctaButton: 'Mulai Konsultasi',
    about: {
      kicker: 'Tentang HK-Z LAB',
      heading: 'Laboratorium Software Android Berbasis Konsultasi',
      lead: 'HK-Z LAB membantu pengguna Android memahami kendala software, merencanakan modifikasi secara terukur, dan memulihkan perangkat secara remote — tanpa tebak-tebakan maupun daftar katalog yang membingungkan.',
      imageAlt:
        'Meja kerja modifikasi Android remote dengan laptop gelap dan smartphone terhubung',
      imageFallback: 'Sesi Remote AnyDesk & RustDesk',
      caption: 'Pendampingan Remote Langsung · Arahan Transparan',
      principlesHeading: 'Cara Kami Menangani Setiap Perangkat',
      principles: [
        {
          number: '01',
          title: 'Diagnosis Sebelum Tindakan',
          description:
            'Setiap tipe dan chipset punya karakteristik berbeda. Kami memeriksa kondisi dan kompatibilitas perangkat sebelum mengusulkan langkah apa pun.',
        },
        {
          number: '02',
          title: 'Remote & Praktis',
          description:
            'Pengerjaan dilakukan langsung via AnyDesk atau RustDesk sehingga Anda dapat memantau seluruh proses dari layar tanpa mengirim perangkat fisik.',
        },
        {
          number: '03',
          title: 'Bahasa Sederhana',
          description:
            'Anda tidak perlu mengetahui istilah teknis di awal. Cukup ceritakan kondisi perangkat, lalu kami bantu terjemahkan menjadi opsi yang aman.',
        },
        {
          number: '04',
          title: 'Estimasi yang Jujur',
          description:
            'Seluruh perkiraan biaya selalu ditampilkan sebagai estimasi awal — biaya akhir baru dikonfirmasi setelah pemeriksaan teknisi.',
        },
        {
          number: '05',
          title: 'Persetujuan Transparan',
          description:
            'Risiko seperti garansi, deteksi aplikasi perbankan, atau penghapusan data dijelaskan terlebih dahulu sebelum pengerjaan dimulai.',
        },
      ],
    },
    info: {
      kicker: 'Info Layanan',
      heading: 'Hal yang Dapat Kami Bantu',
      lead: 'Alih-alih memilih dari daftar harga seperti toko online, mulai konsultasi singkat agar teknisi kami mencocokkan solusi paling aman untuk perangkat Anda.',
      noteNoCatalog:
        'HK-Z LAB tidak menampilkan katalog pemesanan konvensional. Cakupan tindakan, kelayakan, dan biaya final selalu dikonfirmasi setelah pemeriksaan perangkat.',
      domainsHeading: 'Cakupan Bantuan Teknis',
      domains: [
        {
          title: 'Troubleshooting & Pemulihan Software',
          summary:
            'Pemeriksaan serta penanganan kendala error sistem, crash, bootloop, stuck logo, maupun kegagalan proses flashing.',
          examples: 'Analisis bootloop · Cek Fastboot/Recovery · Rencana pemulihan softbrick',
        },
        {
          title: 'Root & Modifikasi Sistem',
          summary:
            'Pengecekan kompatibilitas terstruktur dan pendampingan setup bagi pengguna yang membutuhkan akses sistem atau modul terverifikasi.',
          examples: 'Cek Magisk & KernelSU · Kompatibilitas modul · Penyesuaian aman',
        },
        {
          title: 'Bootloader & Firmware Resmi',
          summary:
            'Pendampingan remote bertahap untuk prosedur unlock bootloader resmi, pembaruan firmware, custom recovery, dan instalasi ulang stock firmware.',
          examples: 'Panduan prosedur unlock · Pencocokan firmware wilayah · Setup recovery',
        },
        {
          title: 'Custom ROM & Optimasi',
          summary:
            'Dukungan instalasi dan pembaruan Custom ROM yang kompatibel, serta pembersihan sistem agar pemakaian harian terasa lebih ringan.',
          examples: 'Cek kompatibilitas ROM · Pembersihan bloatware · Tuning sistem',
        },
      ],
      processHeading: 'Alur Konsultasi hingga Pengerjaan',
      processLead: 'Dari pesan pertama hingga pengecekan akhir, seluruh tahapan berlangsung jelas.',
      steps: [
        {
          step: 1,
          number: '01',
          title: 'Konsultasi Terpandu',
          description: 'Ceritakan spesifikasi, gejala, dan kebutuhan perangkat melalui obrolan konsultasi.',
          detail: 'Hanya perlu sekitar dua menit dan pertanyaan yang tidak relevan otomatis dilewati.',
        },
        {
          step: 2,
          number: '02',
          title: 'Peninjauan Teknisi',
          description: 'Kirim ringkasan ke WhatsApp atau Telegram untuk pengecekan kompatibilitas awal secara gratis.',
          detail: 'Kami menjelaskan opsi realistis serta persiapan teknis yang diperlukan.',
        },
        {
          step: 3,
          number: '03',
          title: 'Konfirmasi Risiko & Biaya',
          description: 'Risiko penghapusan data, garansi, serta biaya final dikonfirmasi sebelum mulai.',
          detail: 'Tidak ada biaya tersembunyi dan tanpa kewajiban lanjut.',
        },
        {
          step: 4,
          number: '04',
          title: 'Sesi Remote',
          description: 'Terhubung via AnyDesk atau RustDesk melalui PC atau laptop sambil memantau langsung.',
          detail: 'Anda tetap memegang kendali penuh selama sesi berlangsung.',
        },
        {
          step: 5,
          number: '05',
          title: 'Eksekusi & Verifikasi',
          description: 'Langkah software yang disepakati dijalankan secara bertahap dan diperiksa kestabilannya.',
          detail: 'Fungsi utama perangkat dicek kembali sebelum sesi selesai.',
        },
      ],
    },
    guide: {
      kicker: 'Panduan Remote',
      heading: 'Persiapan Sebelum Sesi Remote',
      lead: 'Beberapa persiapan sederhana membantu sesi pendampingan berjalan lancar dan aman.',
      steps: [
        {
          number: '01',
          title: 'Siapkan PC atau Laptop Windows',
          description:
            'Sebagian besar proses flashing, pemulihan, unlock, dan root memerlukan PC atau laptop Windows. Untuk konsultasi awal saja cukup menggunakan smartphone.',
        },
        {
          number: '02',
          title: 'Gunakan Kabel Data USB yang Stabil',
          description:
            'Hindari kabel khusus charger atau kabel yang longgar. Koneksi stabil mencegah terputusnya perangkat saat proses penting.',
        },
        {
          number: '03',
          title: 'Pasang AnyDesk atau RustDesk',
          description:
            'Unduh aplikasi remote pilihan Anda sebelum jadwal sesi dimulai bersama teknisi.',
        },
        {
          number: '04',
          title: 'Cadangkan Data Penting',
          description:
            'Jika perangkat masih dapat diakses, cadangkan foto, chat, dan dokumen penting sebelum unlock, clean flash, atau pemulihan besar.',
        },
        {
          number: '05',
          title: 'Pastikan Baterai & Internet Stabil',
          description:
            'Usahakan daya baterai mencukupi (idealnya di atas 50%) serta koneksi internet stabil untuk mengunduh file resmi yang dibutuhkan.',
        },
      ],
      safetyHeading: 'Pengingat Privasi & Keamanan',
      safetyItems: [
        'Jangan pernah membagikan password akun, kode OTP, atau PIN kunci layar di dalam obrolan.',
        'Biarkan layar sesi remote tetap terbuka agar Anda dapat memantau setiap tindakan dan memutus koneksi kapan saja.',
        'Ikuti arahan kombinasi tombol (Fastboot / Recovery) secara hati-hati saat diminta teknisi.',
      ],
    },
    faq: {
      kicker: 'FAQ',
      heading: 'Pertanyaan yang Sering Diajukan',
      lead: 'Jawaban singkat seputar konsultasi HK-Z LAB, pengecekan kompatibilitas, dan alur sesi remote.',
      items: [
        {
          question: 'Apakah website ini menggunakan AI atau mengirim jawaban ke server?',
          answer:
            'Tidak. Asisten konsultasi berjalan sepenuhnya secara lokal di browser menggunakan alur percakapan terpandu tanpa API AI eksternal maupun database. Tidak ada data yang terkirim sebelum Anda memilih mengirim ringkasan ke WhatsApp atau menyalinnya ke Telegram.',
        },
        {
          question: 'Bagaimana jika saya tidak tahu nama layanan atau istilah teknisnya?',
          answer:
            'Anda tidak perlu menghafal istilah teknis apa pun. Mulai konsultasi, ceritakan kondisi perangkat dengan bahasa sehari-hari, lalu teknisi kami akan membantu meninjau opsi yang paling tepat.',
        },
        {
          question: 'Apakah biaya yang muncul di chatbot adalah harga final?',
          answer:
            'Bukan. Estimasi biaya bukan harga final. Biaya akhir ditentukan setelah pemeriksaan kondisi perangkat dan konfirmasi teknisi HK-Z Lab.',
        },
        {
          question: 'Apakah seluruh pengerjaan dilakukan secara remote?',
          answer:
            'Ya. Pendampingan dilakukan secara remote melalui AnyDesk atau RustDesk sehingga Anda tidak perlu mengirim perangkat fisik.',
        },
        {
          question: 'Apakah harus selalu menggunakan PC atau laptop?',
          answer:
            'Untuk konsultasi awal cukup menggunakan smartphone. Namun pengerjaan teknis seperti flashing, unlock bootloader, pemasangan recovery, atau root umumnya memerlukan PC/laptop Windows beserta kabel data USB.',
        },
        {
          question: 'Apakah data internal akan terhapus?',
          answer:
            'Unlock bootloader, instalasi Custom ROM bersih, atau sebagian proses pemulihan Stock ROM dapat menghapus data internal. Selalu cadangkan data penting terlebih dahulu jika perangkat masih bisa diakses.',
        },
        {
          question: 'Apakah root dapat memengaruhi garansi atau aplikasi bank?',
          answer:
            'Ya, proses unlock bootloader dan root umumnya memengaruhi kebijakan garansi resmi serta dapat terdeteksi oleh sebagian aplikasi perbankan atau keamanan. Risiko ini akan dijelaskan sebelum pengerjaan dimulai.',
        },
        {
          question: 'Apakah hasil perbaikan atau kompatibilitas selalu dijamin?',
          answer:
            'Tidak ada jaminan hasil perbaikan, kompatibilitas, maupun biaya pasti sebelum teknisi memeriksa model perangkat, ketersediaan firmware, dan memastikan kendala tidak disebabkan kerusakan hardware.',
        },
        {
          question: 'Bagaimana cara menghubungi teknisi HK-Z LAB?',
          answer:
            'Tekan tombol "Mulai Konsultasi" dan selesaikan obrolan singkat. Di bagian akhir, tersedia opsi langsung untuk mengirim ringkasan via WhatsApp atau menyalinnya untuk Telegram.',
        },
      ],
    },
    terms: {
      kicker: 'Syarat & Ketentuan',
      heading: 'Ketentuan Konsultasi & Layanan',
      lead: 'Aturan yang transparan membantu menjaga keamanan perangkat dan kejelasan bagi kedua pihak.',
      sections: [
        {
          title: '1. Estimasi Biaya Bukan Harga Final',
          body: 'Seluruh angka biaya yang ditampilkan asisten konsultasi bersifat estimasi awal. Biaya akhir ditentukan setelah pemeriksaan kondisi perangkat dan konfirmasi langsung dari teknisi HK-Z Lab.',
        },
        {
          title: '2. Tidak Ada Janji Hasil Sebelum Diagnosis',
          body: 'Keberhasilan pengerjaan software bergantung pada kompatibilitas perangkat, kebijakan bootloader, ketersediaan firmware, serta kondisi hardware. HK-Z Lab tidak menjanjikan hasil perbaikan, kompatibilitas, atau biaya pasti tanpa diagnosis awal.',
        },
        {
          title: '3. Persetujuan Pelanggan & Tanggung Jawab Data',
          body: 'Seluruh tindakan remote hanya dijalankan atas persetujuan pemilik perangkat. Karena sebagian prosedur software dapat menghapus data internal, pelanggan sangat disarankan melakukan backup data terlebih dahulu jika perangkat masih bisa diakses.',
        },
        {
          title: '4. Garansi & Kebijakan Aplikasi Pihak Ketiga',
          body: 'Unlock bootloader, root, dan modifikasi firmware dapat memengaruhi masa garansi resmi pabrikan serta memicu deteksi keamanan pada aplikasi perbankan, pembayaran, atau streaming tertentu.',
        },
        {
          title: '5. Privasi & Kredensial',
          body: 'Pelanggan tidak boleh mencantumkan password akun, kode OTP, PIN perangkat, maupun kunci pribadi di dalam pesan konsultasi maupun ringkasan obrolan.',
        },
        {
          title: '6. Fitur Konsultasi Berjalan Lokal',
          body: 'Asisten konsultasi berjalan statis di browser tanpa API AI eksternal, backend, ataupun database penyimpanan. Ringkasan hanya dibagikan saat Anda sendiri mengirimkannya melalui WhatsApp atau Telegram.',
        },
      ],
    },
  },
  footer: {
    copyright: 'HK-Z LAB © 2026',
    subtitle: 'Konsultasi Teknis Android.',
    tagline: 'Modify. Optimize. Restore.',
    remoteInfo: 'Pendampingan Remote — AnyDesk / RustDesk.',
    navAriaLabel: 'Navigasi footer',
    disclaimer:
      'Estimasi biaya selama konsultasi bukan harga final. Seluruh pengerjaan remote memerlukan persetujuan pelanggan dan pemeriksaan awal teknisi.',
  },
  toast: {
    closeAria: 'Tutup notifikasi',
  },
};
