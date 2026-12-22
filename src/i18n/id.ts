import type { TranslationDictionary } from './types';

export const id: TranslationDictionary = {
  meta: {
    title: 'HK-Z LAB — Modifikasi & Perbaikan Android',
    description:
      'Layanan Modifikasi & Perbaikan Android Remote Profesional. Root, Unlock Bootloader, Flashing, Custom ROM, Optimasi, dan Troubleshooting melalui AnyDesk / RustDesk.',
    ogDescription:
      'Modify. Optimize. Restore. Layanan modifikasi Android dan perbaikan software remote profesional melalui AnyDesk / RustDesk.',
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
    services: 'Layanan',
    request: 'Pesan',
    process: 'Alur Kerja',
    faq: 'FAQ',
    contact: 'Kontak',
    requestService: 'Pesan Layanan',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
  },
  hero: {
    kicker: 'HK-Z LAB · Modifikasi & Perbaikan Android',
    headline: 'Maksimalkan Potensi Penuh Perangkat Android Anda.',
    tagline: 'Modify. Optimize. Restore.',
    description:
      'Solusi modifikasi Android tingkat lanjut. Layanan remote profesional untuk Root, Unlock Bootloader, Flashing Firmware, Custom ROM, dan pemulihan software melalui AnyDesk atau RustDesk.',
    requestCta: 'Pesan Layanan',
    exploreCta: 'Jelajahi Layanan',
    meta1: 'Layanan Remote Tersedia',
    meta2: 'Diagnosis Awal Gratis',
    meta3: 'Pendampingan Profesional',
    imageAlt:
      'Foto makro studio motherboard smartphone Android modern dan peralatan presisi di HK-Z LAB',
    imageFallback: 'Diagnostik Hardware & Software HK-Z LAB',
    captionLeft: 'AnyDesk · RustDesk',
    captionRight: 'Laboratorium Software Remote',
  },
  catalog: {
    kicker: 'Katalog Layanan',
    heading: 'Pilih Layanan Sesuai Kebutuhan Perangkat',
    description:
      'Pilih satu atau beberapa layanan untuk otomatis masuk ke formulir pemesanan dan estimasi biaya real-time.',
    continueBtn: 'Lanjut Pesan ({{count}} · {{total}})',
    filterAriaLabel: 'Filter kategori layanan',
    allServices: 'Semua Layanan ({{count}})',
    priceTypes: {
      fixed: 'Harga tetap',
      starting: 'Estimasi awal',
      free: 'Tanpa biaya',
      quotation: 'Konfirmasi admin',
    },
    selectService: 'Pilih Layanan',
    selected: 'Dipilih',
    freeLabel: 'GRATIS',
    quotationLabel: 'Sesuai Penawaran',
    categories: {
      'root-modification': {
        label: 'Root & Modifikasi',
        shortLabel: 'Root & Mod',
        description:
          'Akses root bersih, konfigurasi modul, debloat sistem, dan optimasi performa harian.',
      },
      'ubl-flashing': {
        label: 'UBL & Flashing',
        shortLabel: 'UBL & Flash',
        description:
          'Pendampingan unlock Bootloader, instalasi firmware resmi, dan custom Recovery.',
      },
      'custom-rom': {
        label: 'Custom ROM',
        shortLabel: 'Custom ROM',
        description:
          'Instalasi, pembaruan, dan porting Custom ROM sesuai kompatibilitas perangkat.',
      },
      troubleshooting: {
        label: 'Troubleshooting',
        shortLabel: 'Troubleshoot',
        description:
          'Diagnosis awal gratis dan pemulihan perangkat bootloop, softbrick, atau error sistem.',
      },
      bundling: {
        label: 'Paket Bundling',
        shortLabel: 'Bundling',
        description:
          'Paket terpadu dengan biaya lebih hemat untuk kebutuhan modifikasi menyeluruh.',
      },
    },
    services: {
      'magisk-root': {
        name: 'Magisk Root',
        description:
          'Instalasi root menggunakan Magisk beserta konfigurasi awal Zygisk dan pengaturan hide dasar.',
      },
      'kernelsu-root': {
        name: 'KernelSU Root',
        description:
          'Implementasi root berbasis kernel untuk perangkat dan kernel yang mendukung KernelSU.',
      },
      'install-module': {
        name: 'Install Module',
        description:
          'Pemasangan dan verifikasi kompatibilitas modul Magisk atau KernelSU yang aman.',
      },
      'debloat-system': {
        name: 'Debloat System',
        description:
          'Pembersihan aplikasi bawaan dan layanan latar yang membebani RAM serta baterai.',
      },
      'system-optimization': {
        name: 'System Optimization',
        description:
          'Penyesuaian parameter sistem untuk responsivitas, manajemen memori, dan efisiensi daya.',
      },
      'ubl-assistance': {
        name: 'UBL Assistance',
        description:
          'Pendampingan proses Unlock Bootloader sesuai prosedur resmi masing-masing merek.',
      },
      'stock-rom-flashing': {
        name: 'Stock ROM Flashing',
        description:
          'Instalasi ulang firmware resmi pabrikan untuk memulihkan sistem ke kondisi standar.',
      },
      'custom-recovery': {
        name: 'Custom Recovery',
        description:
          'Flashing TWRP, OrangeFox, atau custom Recovery kompatibel lainnya untuk kebutuhan modifikasi.',
      },
      'firmware-update': {
        name: 'Firmware Update',
        description:
          'Pembaruan firmware, radio, atau vendor ke versi terbaru yang sesuai wilayah perangkat.',
      },
      'custom-rom-install': {
        name: 'Custom ROM Installation',
        description:
          'Clean flash Custom ROM pilihan lengkap dengan verifikasi booting dan fungsi dasar.',
      },
      'custom-rom-update': {
        name: 'Custom ROM Update',
        description:
          'Pembaruan versi Custom ROM yang sudah terpasang tanpa merusak konfigurasi utama.',
      },
      'port-rom': {
        name: 'Port ROM',
        description:
          'Layanan porting atau penyesuaian Custom ROM khusus berdasarkan ketersediaan source dan chipset.',
      },
      'initial-diagnosis': {
        name: 'Initial Diagnosis',
        description:
          'Konsultasi dan pemeriksaan kondisi software awal untuk menentukan langkah penanganan paling aman.',
      },
      'fix-bootloop': {
        name: 'Fix Bootloop',
        description:
          'Penanganan perangkat yang gagal masuk sistem atau restart berulang akibat error software.',
      },
      'software-troubleshooting': {
        name: 'Software Troubleshooting',
        description:
          'Identifikasi dan perbaikan error sistem, crash aplikasi, atau konflik modul modifikasi.',
      },
      'software-recovery': {
        name: 'Software Recovery',
        description:
          'Pemulihan sistem dari kondisi softbrick, stuck Fastboot, atau gagal flashing firmware.',
      },
      'bundle-root': {
        name: 'HK-Z Root Package',
        description:
          'Paket praktis untuk akses root lengkap dengan verifikasi status dan kestabilan sistem.',
        includes: 'Root + Verification',
      },
      'bundle-performance': {
        name: 'HK-Z Performance',
        description:
          'Kombinasi pembersihan bloatware dan tuning sistem untuk performa harian yang lebih ringan.',
        includes: 'Debloat + Optimization',
      },
      'bundle-full': {
        name: 'Full Package',
        description:
          'Setup lengkap mulai dari pemasangan custom Recovery, migrasi Custom ROM, hingga aktivasi root.',
        includes: 'Custom ROM + Root + Recovery',
      },
      'bundle-full-mod': {
        name: 'HK-Z Full Modification',
        description:
          'Solusi modifikasi terpadu mencakup akses root, pemasangan modul, dan optimasi menyeluruh.',
        includes: 'Root + Module + Optimization',
      },
    },
  },
  priceCalc: {
    ariaLabel: 'Estimasi harga layanan',
    heading: 'Ringkasan Estimasi Harga',
    subtitle: 'Kalkulasi otomatis real-time',
    reset: 'Reset',
    selectedServices: 'Layanan Dipilih ({{count}})',
    emptyState:
      'Belum ada layanan dipilih. Pilih layanan dari katalog atau pada Langkah 2.',
    removeAria: 'Hapus {{name}}',
    estimatedTotal: 'Estimasi Total',
    priceStatus: 'Status Harga',
    additionalNotes: 'Catatan Tambahan',
    disclaimer:
      'Estimasi harga dapat berubah berdasarkan kondisi perangkat, tingkat kesulitan, dan kebutuhan pengerjaan. Harga final akan dikonfirmasi oleh admin HK-Z LAB.',
    status: {
      empty: 'Belum ada layanan dipilih',
      free: 'Diagnosis awal tanpa biaya',
      quotationOnly: 'Sesuai Penawaran — harga final dikonfirmasi admin',
      quotationMixed:
        'Estimasi awal + layanan Sesuai Penawaran (konfirmasi admin)',
      starting: 'Estimasi awal — harga final dikonfirmasi admin',
      fixed: 'Estimasi harga tetap (menunggu konfirmasi perangkat)',
    },
    totalQuotation: 'Perlu Konfirmasi',
  },
  form: {
    kicker: 'Pemesanan Layanan Interaktif',
    heading: 'Ajukan Permintaan Layanan',
    subtitle:
      'Ceritakan kondisi perangkat Anda dan biarkan HK-Z LAB menangani selebihnya.',
    steps: {
      s1Short: 'Perangkat',
      s1Label: 'Informasi Perangkat',
      s2Short: 'Layanan',
      s2Label: 'Pilihan Layanan',
      s3Short: 'Kendala',
      s3Label: 'Deskripsi Kendala',
      s4Short: 'Metode',
      s4Label: 'Metode Layanan',
      s5Short: 'Detail',
      s5Label: 'Informasi Tambahan',
      s6Short: 'Ringkasan',
    },
    stepIndicator: 'Langkah {{current}} dari {{total}}',
    back: 'Sebelumnya',
    next: 'Selanjutnya',
    reviewSummary: 'Tinjau Ringkasan Pesanan',
    preparing: 'Menyiapkan...',
    validationToast: 'Lengkapi kolom wajib yang ditandai terlebih dahulu.',
    optionalTag: '(Opsional)',
    step1: {
      title: 'Langkah 1 — Informasi Perangkat',
      subtitle:
        'Masukkan detail spesifikasi perangkat Anda agar proses pengecekan kompatibilitas lebih akurat.',
      brandLabel: 'Merek HP',
      brandPlaceholder: 'Pilih merek perangkat',
      brandError: 'Pilih merek perangkat Anda.',
      modelLabel: 'Model HP',
      modelPlaceholder: 'Contoh: Redmi Note 10 Pro, Galaxy A54',
      modelError: 'Masukkan model perangkat Anda.',
      codenameLabel: 'Codename',
      codenamePlaceholder: 'Contoh: sweet, alioth, raphael',
      androidLabel: 'Versi Android',
      androidPlaceholder: 'Contoh: Android 13 / Android 14',
      androidError: 'Masukkan versi Android saat ini.',
      romLabel: 'ROM Saat Ini',
      romPlaceholder: 'Contoh: MIUI 14, HyperOS, One UI 6, LineageOS',
      romError: 'Masukkan ROM yang digunakan saat ini.',
      chipsetLabel: 'Chipset',
      chipsetPlaceholder: 'Contoh: Snapdragon 732G, Dimensity 8100',
      othersBrand: 'Lainnya',
    },
    step2: {
      title: 'Langkah 2 — Pilihan Layanan',
      subtitle:
        'Pilih satu atau lebih layanan. Layanan dengan tanda (+) atau Sesuai Penawaran akan dikonfirmasi harga akhirnya oleh admin.',
      errorMinOne: 'Pilih minimal satu layanan untuk melanjutkan.',
      errorSummary: 'Pilih minimal satu layanan untuk melihat ringkasan.',
      confirmationNotice:
        'Pilihan Anda mencakup layanan dengan harga mulai dari (+) atau Sesuai Penawaran. Harga final akan dikonfirmasi oleh admin HK-Z LAB setelah pemeriksaan perangkat.',
    },
    step3: {
      title: 'Langkah 3 — Deskripsi Kendala',
      subtitle:
        'Jelaskan kondisi perangkat saat ini untuk membantu proses pemeriksaan awal oleh admin.',
      conditionLabel: 'Kondisi Perangkat Saat Ini',
      issueSummaryLabel: 'Apa kendala HP Anda?',
      issueSummaryPlaceholder:
        'Contoh: Bootloop setelah install module / ingin root',
      sinceWhenLabel: 'Sejak kapan masalah terjadi?',
      sinceWhenPlaceholder: 'Contoh: Kemarin malam / Baru saja / Normal',
      alreadyTriedLabel: 'Apa yang sudah dicoba?',
      alreadyTriedPlaceholder:
        'Contoh: Wipe cache, restart paksa, belum mencoba apa pun',
      homescreenLabel: 'Apakah HP masih bisa masuk homescreen?',
      recoveryLabel: 'Apakah masih bisa masuk mode Recovery?',
      fastbootLabel: 'Apakah masih bisa masuk mode Fastboot?',
      bootloaderLabel: 'Apakah Bootloader sudah terbuka?',
      rootLabel: 'Apakah perangkat sudah di-root?',
      detailsLabel: 'Penjelasan Lebih Detail',
      detailsPlaceholder:
        'Tuliskan kronologi atau kebutuhan spesifik Anda (misalnya Custom ROM yang diinginkan, modul tertentu, atau pesan error di layar)...',
      triOptions: {
        Ya: 'Ya',
        Tidak: 'Tidak',
        'Tidak yakin': 'Tidak yakin',
      },
      bootloaderOptions: {
        Unlocked: 'Unlocked',
        Locked: 'Locked',
        'Tidak yakin': 'Tidak yakin',
      },
      rootOptions: {
        Rooted: 'Rooted',
        'Not Rooted': 'Belum Root',
        'Tidak yakin': 'Tidak yakin',
      },
      conditions: {
        'Normal / Need Modification': 'Normal / Butuh Modifikasi',
        Bootloop: 'Bootloop',
        'Stuck Logo': 'Stuck Logo',
        Softbrick: 'Softbrick',
        Hardbrick: 'Hardbrick',
        'Stuck Fastboot': 'Stuck Fastboot',
        'Stuck Recovery': 'Stuck Recovery',
        'Error Flashing': 'Error Flashing',
        'Root Failed': 'Gagal Root',
        'System Error': 'Error Sistem',
        Other: 'Lainnya',
      },
    },
    step4: {
      title: 'Langkah 4 — Metode Layanan',
      subtitle:
        'Pilih metode komunikasi dan akses remote yang paling nyaman bagi Anda.',
      notice:
        'Layanan remote membutuhkan koneksi internet yang stabil dan bantuan pengguna saat diperlukan (seperti menekan kombinasi tombol Fastboot atau Recovery pada perangkat).',
      methods: {
        AnyDesk: {
          title: 'AnyDesk',
          description:
            'Sesi remote langsung melalui PC atau laptop menggunakan aplikasi AnyDesk.',
          note: 'Direkomendasikan untuk flashing, UBL, dan root.',
        },
        RustDesk: {
          title: 'RustDesk',
          description:
            'Alternatif remote open-source yang ringan dengan koneksi stabil dan terenkripsi.',
          note: 'Ideal bagi Anda yang lebih memilih RustDesk.',
        },
        'Remote Assistance': {
          title: 'Remote Assistance',
          description:
            'Pendampingan langkah demi langkah secara remote untuk proses teknis tertentu.',
          note: 'Platform remote disepakati bersama admin.',
        },
        'Consultation First': {
          title: 'Konsultasi Dulu',
          description:
            'Konsultasi awal terlebih dahulu sebelum menentukan metode pengerjaan terbaik.',
          note: 'Cocok jika masih ragu dengan kondisi perangkat Anda.',
        },
      },
    },
    step5: {
      title: 'Langkah 5 — Informasi Tambahan',
      subtitle:
        'Seluruh kolom di langkah ini bersifat opsional untuk memudahkan admin menghubungi Anda kembali.',
      nameLabel: 'Nama Pelanggan',
      namePlaceholder: 'Nama atau panggilan Anda',
      whatsappLabel: 'Nomor WhatsApp',
      whatsappPlaceholder: '08xxxxxxxxxx',
      whatsappError:
        'Format nomor WhatsApp tidak valid (contoh: 081234567890).',
      telegramLabel: 'Username Telegram',
      telegramPlaceholder: '@username',
      scheduleLabel: 'Jadwal yang Diinginkan',
      schedulePlaceholder: 'Contoh: Malam ini jam 20.00 WIB',
      notesLabel: 'Catatan Tambahan',
      notesPlaceholder: 'Catatan tambahan untuk admin...',
      uploadLabel: 'Unggah Bukti / Foto Kondisi HP',
      uploadOptional: '(Opsional, maks 3 gambar)',
      uploadButton: 'Pilih Screenshot / Foto Kondisi Perangkat',
      removePhotoAria: 'Hapus foto {{name}}',
      uploadHint:
        'Pratinjau foto hanya disimpan di browser Anda. Lampirkan secara manual setelah chat WhatsApp atau Telegram terbuka.',
      securityNotice:
        'Demi keamanan Anda, jangan pernah memasukkan password akun, kode OTP, PIN layar, atau kredensial sensitif lainnya di formulir ini.',
      maxPhotosToast: 'Maksimal 3 foto dapat dilampirkan sebagai referensi.',
      invalidImageToast: '{{name}} bukan file gambar yang didukung.',
      fileTooLargeToast: 'Ukuran {{name}} melebihi batas 5 MB.',
    },
    quickSend: {
      label: 'Kirim Langsung',
      whatsapp: 'Kirim via WhatsApp',
      copyMessage: 'Salin Pesan',
      telegram: 'Telegram',
      copiedToast: 'Pesan disalin. Tempel di Telegram {{handle}}.',
      copyFailToast: 'Gagal menyalin pesan. Silakan buka ringkasan pesanan.',
    },
  },
  summary: {
    kicker: 'Ringkasan Pesanan',
    heading: 'Periksa Ringkasan Pesanan Anda',
    subtitle:
      'Pastikan seluruh data perangkat dan layanan sudah benar sebelum dikirim ke admin HK-Z LAB.',
    editAll: 'Ubah Informasi',
    editShort: 'Ubah',
    deviceTitle: 'Informasi Perangkat',
    brand: 'Merek',
    model: 'Model',
    codename: 'Codename',
    androidVersion: 'Versi Android',
    currentRom: 'ROM Saat Ini',
    chipset: 'Chipset',
    servicesTitle: 'Layanan Dipilih',
    estimatedTotal: 'Estimasi Total',
    problemTitle: 'Kendala & Kondisi',
    status: 'Status',
    accessTriLabel: 'Homescreen / Recovery / Fastboot',
    bootloaderRootLabel: 'Bootloader / Root',
    issueLabel: 'Kendala:',
    sinceLabel: 'Sejak:',
    triedLabel: 'Sudah dicoba:',
    methodCustomerTitle: 'Metode & Pelanggan',
    remoteMethod: 'Metode Remote',
    name: 'Nama',
    customerFallback: 'Pelanggan',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    preferredSchedule: 'Jadwal Diinginkan',
    attachedPhotos: 'Foto Terlampir',
    attachedPhotosValue: '{{count}} file (kirim manual di chat)',
    notesLabel: 'Catatan:',
    photoNotice:
      'Link WhatsApp dan Telegram hanya membawa teks pesanan. Setelah chat terbuka, silakan lampirkan {{count}} foto kondisi perangkat Anda secara manual.',
    sendWhatsApp: 'Konfirmasi & Kirim via WhatsApp',
    copyTelegram: 'Salin untuk Telegram',
    copied: 'Pesan Disalin!',
    openTelegram: 'Buka Telegram ({{handle}})',
    showPreview: 'Lihat pratinjau teks pesan',
    hidePreview: 'Sembunyikan pratinjau pesan',
    telegramNotePrefix:
      'Catatan: Telegram tidak mendukung pengisian pesan otomatis melalui link publik. Gunakan tombol',
    telegramNoteStrong: 'Salin untuk Telegram',
    telegramNoteMiddle: 'lalu tempel (paste) pesan ke chat',
    previewTitle: 'Pratinjau Pesan Terformat',
    copyText: 'Salin teks',
    copiedToast:
      'Pesan pesanan berhasil disalin. Silakan tempel (paste) pada chat Telegram @miuzuka_kiyotaka.',
    copyFailToast:
      'Gagal menyalin otomatis. Buka pratinjau pesan dan salin secara manual.',
  },
  whyChoose: {
    kicker: 'Mengapa Memilih HK-Z LAB',
    heading: 'Pendekatan Laboratorium untuk Modifikasi Android Anda',
    description:
      'Setiap perangkat ditangani secara terukur dengan pemeriksaan awal, estimasi terbuka, dan eksekusi remote yang dapat Anda pantau langsung.',
    imageAlt:
      'Meja kerja modifikasi Android remote dengan laptop gelap dan smartphone terhubung',
    imageFallback: 'Sesi Remote AnyDesk & RustDesk',
    caption: 'Sesi Remote Langsung · Alur Kerja Transparan',
    items: [
      {
        number: '01',
        title: 'Layanan Profesional',
        description:
          'Pengerjaan modifikasi Android dengan pendekatan teknis dan terstruktur.',
      },
      {
        number: '02',
        title: 'Pendampingan Remote',
        description:
          'Layanan praktis menggunakan AnyDesk dan RustDesk tanpa perlu mengirim perangkat.',
      },
      {
        number: '03',
        title: 'Diagnosis Awal Gratis',
        description:
          'Konsultasi dan pemeriksaan awal gratis sebelum Anda memutuskan pengerjaan.',
      },
      {
        number: '04',
        title: 'Harga Transparan',
        description:
          'Estimasi harga jelas sebelum pengerjaan dimulai dan dikonfirmasi admin.',
      },
      {
        number: '05',
        title: 'Dukungan Teknis',
        description:
          'Bantuan terarah untuk kebutuhan modifikasi dan pemulihan software Android.',
      },
    ],
  },
  process: {
    kicker: 'Alur Kerja',
    heading: 'Alur Pengerjaan Remote yang Terstruktur',
    description:
      'Klik setiap tahapan untuk melihat rincian proses dari pengajuan hingga verifikasi akhir perangkat Anda.',
    stepPrefix: 'Langkah {{num}}',
    detailPrefix: 'Tahap {{num}} · {{title}}',
    steps: [
      {
        step: 1,
        number: '01',
        title: 'Kirim Permintaan',
        description:
          'Pelanggan mengisi informasi perangkat, layanan yang dibutuhkan, dan kendala.',
        detail:
          'Data terstruktur membantu mempercepat proses pengecekan kompatibilitas perangkat.',
      },
      {
        step: 2,
        number: '02',
        title: 'Diagnosis Awal',
        description:
          'Admin melakukan pemeriksaan awal terhadap kondisi software dan status Bootloader.',
        detail:
          'Tahap ini gratis untuk memastikan tindakan teknis yang paling aman dan sesuai.',
      },
      {
        step: 3,
        number: '03',
        title: 'Konfirmasi Harga',
        description:
          'Estimasi dan biaya final dikonfirmasi secara transparan sebelum pengerjaan.',
        detail:
          'Tidak ada biaya tersembunyi. Pengerjaan dimulai setelah kedua pihak setuju.',
      },
      {
        step: 4,
        number: '04',
        title: 'Koneksi Remote',
        description:
          'Pelanggan terhubung menggunakan AnyDesk atau RustDesk melalui PC / laptop.',
        detail:
          'Pastikan koneksi internet stabil dan kabel data USB dalam kondisi baik.',
      },
      {
        step: 5,
        number: '05',
        title: 'Eksekusi Layanan',
        description:
          'Proses modifikasi, flashing, atau perbaikan software dilakukan secara bertahap.',
        detail:
          'Anda dapat memantau seluruh proses secara langsung dari layar perangkat Anda.',
      },
      {
        step: 6,
        number: '06',
        title: 'Verifikasi Akhir',
        description:
          'Pemeriksaan hasil akhir, kestabilan booting, dan konfirmasi kepada pelanggan.',
        detail:
          'Sesi selesai setelah fungsi utama dan modifikasi yang diminta terverifikasi.',
      },
    ],
  },
  faq: {
    kicker: 'Pertanyaan Umum',
    heading: 'Pertanyaan yang Sering Diajukan',
    description:
      'Informasi penting mengenai kompatibilitas perangkat, risiko teknis, dan alur pengerjaan remote di HK-Z LAB.',
    items: [
      {
        question: 'Apakah layanan dilakukan secara remote?',
        answer:
          'Ya. Seluruh layanan HK-Z LAB dilakukan secara remote melalui AnyDesk atau RustDesk dengan pendampingan langsung selama sesi berlangsung. Anda tidak perlu mengirim perangkat fisik.',
      },
      {
        question: 'Apakah harus menggunakan PC atau laptop?',
        answer:
          'Untuk layanan flashing, unlock Bootloader, pemasangan custom Recovery, root, dan pemulihan bootloop umumnya wajib menggunakan PC atau laptop Windows beserta kabel USB data yang stabil. Untuk konsultasi awal saja cukup menggunakan smartphone.',
      },
      {
        question: 'Apakah semua tipe Android didukung?',
        answer:
          'Tidak semua model dan chipset memiliki dukungan unlock Bootloader, custom Recovery, atau firmware yang sama. Kompatibilitas perangkat Anda akan diperiksa terlebih dahulu saat diagnosis awal sebelum pengerjaan disetujui.',
      },
      {
        question: 'Apakah Root dapat menyebabkan kehilangan garansi?',
        answer:
          'Pada umumnya proses Unlock Bootloader dan Root dapat memengaruhi kebijakan garansi resmi pabrikan. Selain itu, beberapa aplikasi perbankan atau layanan keamanan dapat mendeteksi modifikasi sistem. Kami akan menjelaskan risikonya terlebih dahulu sebelum eksekusi.',
      },
      {
        question: 'Apakah data akan terhapus saat flashing?',
        answer:
          'Unlock Bootloader, instalasi Custom ROM (clean flash), dan sebagian proses flashing Stock ROM dapat menghapus seluruh data internal perangkat. Kami sangat menyarankan melakukan backup data penting terlebih dahulu jika perangkat masih dapat diakses.',
      },
      {
        question: 'Apakah tersedia konsultasi gratis?',
        answer:
          'Ya. Initial Diagnosis dan konsultasi awal gratis tanpa kewajiban memesan layanan. Silakan kirimkan informasi merek, model, versi Android, dan kendala yang dialami.',
      },
      {
        question: 'Bagaimana jika perangkat mengalami bootloop?',
        answer:
          'Lampirkan informasi kapan bootloop mulai terjadi, apa yang terakhir diubah (misalnya update atau modul tertentu), serta apakah perangkat masih dapat masuk ke mode Recovery atau Fastboot. Selama bukan kerusakan hardware, pemulihan software umumnya dapat diupayakan.',
      },
      {
        question: 'Berapa lama proses pengerjaan?',
        answer:
          'Durasi sangat bergantung pada jenis layanan, kecepatan internet untuk pengunduhan file firmware, serta kondisi perangkat. Pengerjaan ringan seperti root atau debloat biasanya jauh lebih singkat dibanding instalasi ulang firmware berukuran besar atau penanganan softbrick.',
      },
      {
        question: 'Apakah harga sudah termasuk semua kebutuhan?',
        answer:
          'Harga pada katalog merupakan estimasi biaya jasa pengerjaan. Apabila ada kasus dengan tingkat kesulitan khusus, layanan berlabel (+), atau Port ROM (Sesuai Penawaran), harga final akan dikonfirmasi oleh admin sebelum sesi dimulai.',
      },
    ],
  },
  contact: {
    kicker: 'HK-Z LAB · MODIFIKASI & PERBAIKAN ANDROID',
    tagline: 'Modify. Optimize. Restore.',
    description:
      'Hubungi langsung admin HK-Z LAB untuk konsultasi dan diagnosis awal gratis, atau isi formulir permintaan layanan agar estimasi lebih cepat disiapkan.',
    whatsappLabel: 'WhatsApp',
    telegramLabel: 'Telegram',
    requestCta: 'Pesan Layanan',
    chatWhatsApp: 'Chat WhatsApp',
    telegramContact: 'Kontak Telegram',
    quickWaMessage:
      'Halo HK-Z LAB! Saya ingin berkonsultasi mengenai layanan Modifikasi & Perbaikan Android.',
  },
  footer: {
    copyright: 'HK-Z LAB © 2026',
    subtitle: 'Modifikasi & Perbaikan Android.',
    tagline: 'Modify. Optimize. Restore.',
    remoteInfo: 'Layanan Remote — AnyDesk / RustDesk.',
    navAriaLabel: 'Navigasi footer',
    disclaimer:
      'Seluruh layanan dikerjakan atas persetujuan pelanggan. Hasil akhir bergantung pada kompatibilitas perangkat, ketersediaan firmware, dan kondisi perangkat.',
  },
  floating: {
    whatsappAria: 'Chat WhatsApp HK-Z LAB',
    whatsappAriaMobile: 'Chat WhatsApp',
    whatsappLabel: 'WhatsApp',
    requestService: 'Pesan Layanan',
    quickWaMessage:
      'Halo HK-Z LAB! Saya ingin konsultasi layanan Modifikasi & Perbaikan Android.',
  },
  toast: {
    closeAria: 'Tutup notifikasi',
  },
  message: {
    greeting: 'Halo HK-Z LAB!',
    intro: 'Saya ingin melakukan request layanan Android.',
    deviceHeader: '[ INFORMASI PERANGKAT ]',
    brand: 'Merek',
    model: 'Model',
    codename: 'Codename',
    androidVersion: 'Versi Android',
    currentRom: 'ROM Saat Ini',
    chipset: 'Chipset',
    serviceHeader: '[ LAYANAN YANG DIMINTA ]',
    noService: '- Belum ada layanan dipilih',
    conditionHeader: '[ KONDISI PERANGKAT ]',
    status: 'Status',
    homescreen: 'Masuk Homescreen',
    recovery: 'Masuk Recovery',
    fastboot: 'Masuk Fastboot',
    bootloader: 'Bootloader',
    rootStatus: 'Status Root',
    problemHeader: '[ DESKRIPSI KENDALA ]',
    sinceWhen: 'Sejak kapan',
    alreadyTried: 'Yang sudah dicoba',
    additionalDetails: 'Detail tambahan',
    methodHeader: '[ METODE PENGERJAAN ]',
    customerHeader: '[ INFORMASI PELANGGAN ]',
    name: 'Nama',
    customerFallback: 'Pelanggan',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    schedule: 'Jadwal',
    notes: 'Catatan',
    photoAttachments: 'Lampiran Foto',
    photoAttachmentsValue: '{{count}} file dipilih (akan dikirim manual di chat)',
    priceHeader: '[ ESTIMASI BIAYA ]',
    estimatedTotal: 'Estimasi Total',
    priceStatus: 'Status Harga',
    closing:
      'Saya ingin konsultasi dan melakukan pengerjaan melalui HK-Z LAB.',
    thanks: 'Terima kasih!',
  },
};
