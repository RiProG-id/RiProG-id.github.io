import { DeviceCondition, ServiceCategory, ServiceItem, ServiceMethod } from '../types';
import heroLabImage from '../assets/images/hkz_hero_lab_1797946691306.jpg';
import remoteBenchImage from '../assets/images/hkz_remote_bench_1797946694514.jpg';

export const CONTACT = {
  brand: 'HK-Z LAB',
  subtitle: 'ANDROID MODIFICATION & REPAIR',
  tagline: 'Modify. Optimize. Restore.',
  whatsappLocal: '0895377760600',
  whatsappIntl: '62895377760600',
  telegramHandle: '@miuzuka_kiyotaka',
  telegramUrl: 'https://t.me/miuzuka_kiyotaka',
};

export const HERO_IMAGE_PATH = heroLabImage;
export const BENCH_IMAGE_PATH = remoteBenchImage;

export const DEVICE_BRANDS: string[] = [
  'Xiaomi',
  'Redmi',
  'POCO',
  'Samsung',
  'Realme',
  'OPPO',
  'Vivo',
  'OnePlus',
  'Google Pixel',
  'ASUS',
  'Infinix',
  'Tecno',
  'Motorola',
  'Others',
];

export const DEVICE_CONDITIONS: DeviceCondition[] = [
  'Normal / Need Modification',
  'Bootloop',
  'Stuck Logo',
  'Softbrick',
  'Hardbrick',
  'Stuck Fastboot',
  'Stuck Recovery',
  'Error Flashing',
  'Root Failed',
  'System Error',
  'Other',
];

export const SERVICE_METHODS: {
  id: ServiceMethod;
  title: string;
  description: string;
  note: string;
}[] = [
  {
    id: 'AnyDesk',
    title: 'AnyDesk',
    description: 'Sesi remote langsung melalui PC atau laptop menggunakan aplikasi AnyDesk.',
    note: 'Direkomendasikan untuk flashing, UBL, dan root.',
  },
  {
    id: 'RustDesk',
    title: 'RustDesk',
    description: 'Alternatif remote open-source yang ringan dengan koneksi stabil dan terenkripsi.',
    note: 'Ideal bagi pengguna yang lebih memilih RustDesk.',
  },
  {
    id: 'Remote Assistance',
    title: 'Remote Assistance',
    description: 'Pendampingan langkah demi langkah secara remote untuk proses teknis tertentu.',
    note: 'Platform remote ditentukan bersama admin.',
  },
  {
    id: 'Consultation First',
    title: 'Consultation First',
    description: 'Konsultasi awal terlebih dahulu sebelum menentukan metode pengerjaan terbaik.',
    note: 'Cocok jika masih ragu dengan kondisi perangkat.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'root-modification',
    label: 'Root & Modification',
    shortLabel: 'Root & Mod',
    description: 'Akses root bersih, konfigurasi modul, debloat, dan optimasi sistem harian.',
  },
  {
    id: 'ubl-flashing',
    label: 'UBL & Flashing',
    shortLabel: 'UBL & Flash',
    description: 'Pendampingan unlock bootloader, instalasi firmware resmi, dan custom recovery.',
  },
  {
    id: 'custom-rom',
    label: 'Custom ROM',
    shortLabel: 'Custom ROM',
    description: 'Instalasi, pembaruan, dan porting custom ROM sesuai kompatibilitas perangkat.',
  },
  {
    id: 'troubleshooting',
    label: 'Troubleshooting',
    shortLabel: 'Troubleshoot',
    description: 'Diagnosis awal gratis dan pemulihan perangkat bootloop atau error sistem.',
  },
  {
    id: 'bundling',
    label: 'Bundling Package',
    shortLabel: 'Bundling',
    description: 'Paket terpadu dengan biaya lebih efisien untuk kebutuhan modifikasi menyeluruh.',
  },
];

export const SERVICES: ServiceItem[] = [
  // ROOT & MODIFICATION
  {
    id: 'magisk-root',
    categoryId: 'root-modification',
    name: 'Magisk Root',
    description: 'Instalasi root menggunakan Magisk beserta konfigurasi awal Zygisk dan hide dasar.',
    price: 50000,
    priceType: 'fixed',
    priceLabel: 'Rp50.000',
  },
  {
    id: 'kernelsu-root',
    categoryId: 'root-modification',
    name: 'KernelSU Root',
    description: 'Implementasi root berbasis kernel untuk perangkat dan kernel yang mendukung KernelSU.',
    price: 65000,
    priceType: 'fixed',
    priceLabel: 'Rp65.000',
  },
  {
    id: 'install-module',
    categoryId: 'root-modification',
    name: 'Install Module',
    description: 'Pemasangan dan verifikasi kompatibilitas modul Magisk atau KernelSU yang aman.',
    price: 20000,
    priceType: 'fixed',
    priceLabel: 'Rp20.000',
  },
  {
    id: 'debloat-system',
    categoryId: 'root-modification',
    name: 'Debloat System',
    description: 'Pembersihan aplikasi bawaan dan layanan latar yang membebani RAM dan baterai.',
    price: 35000,
    priceType: 'fixed',
    priceLabel: 'Rp35.000',
  },
  {
    id: 'system-optimization',
    categoryId: 'root-modification',
    name: 'System Optimization',
    description: 'Penyesuaian parameter sistem untuk responsivitas, manajemen memori, dan efisiensi daya.',
    price: 40000,
    priceType: 'fixed',
    priceLabel: 'Rp40.000',
  },

  // UBL & FLASHING
  {
    id: 'ubl-assistance',
    categoryId: 'ubl-flashing',
    name: 'UBL Assistance',
    description: 'Pendampingan proses Unlock Bootloader sesuai prosedur resmi masing-masing merek.',
    price: 50000,
    priceType: 'fixed',
    priceLabel: 'Rp50.000',
  },
  {
    id: 'stock-rom-flashing',
    categoryId: 'ubl-flashing',
    name: 'Stock ROM Flashing',
    description: 'Instalasi ulang firmware resmi pabrikan untuk memulihkan sistem ke kondisi standar.',
    price: 60000,
    priceType: 'fixed',
    priceLabel: 'Rp60.000',
  },
  {
    id: 'custom-recovery',
    categoryId: 'ubl-flashing',
    name: 'Custom Recovery',
    description: 'Flashing TWRP, OrangeFox, atau recovery kompatibel lainnya untuk kebutuhan modifikasi.',
    price: 50000,
    priceType: 'fixed',
    priceLabel: 'Rp50.000',
  },
  {
    id: 'firmware-update',
    categoryId: 'ubl-flashing',
    name: 'Firmware Update',
    description: 'Pembaruan firmware, radio, atau vendor ke versi terbaru yang sesuai wilayah perangkat.',
    price: 45000,
    priceType: 'fixed',
    priceLabel: 'Rp45.000',
  },

  // CUSTOM ROM
  {
    id: 'custom-rom-install',
    categoryId: 'custom-rom',
    name: 'Custom ROM Installation',
    description: 'Clean flash custom ROM pilihan lengkap dengan verifikasi booting dan fungsi dasar.',
    price: 85000,
    priceType: 'fixed',
    priceLabel: 'Rp85.000',
  },
  {
    id: 'custom-rom-update',
    categoryId: 'custom-rom',
    name: 'Custom ROM Update',
    description: 'Pembaruan versi custom ROM yang sudah terpasang tanpa merusak konfigurasi utama.',
    price: 60000,
    priceType: 'fixed',
    priceLabel: 'Rp60.000',
  },
  {
    id: 'port-rom',
    categoryId: 'custom-rom',
    name: 'Port ROM',
    description: 'Layanan porting atau penyesuaian ROM khusus berdasarkan ketersediaan source dan chipset.',
    price: null,
    priceType: 'quotation',
    priceLabel: 'By Quotation',
  },

  // TROUBLESHOOTING
  {
    id: 'initial-diagnosis',
    categoryId: 'troubleshooting',
    name: 'Initial Diagnosis',
    description: 'Konsultasi dan pemeriksaan kondisi software awal untuk menentukan langkah penanganan.',
    price: 0,
    priceType: 'free',
    priceLabel: 'GRATIS',
  },
  {
    id: 'fix-bootloop',
    categoryId: 'troubleshooting',
    name: 'Fix Bootloop',
    description: 'Penanganan perangkat yang gagal masuk sistem atau restart berulang akibat error software.',
    price: 50000,
    priceType: 'starting',
    priceLabel: 'Rp50.000+',
  },
  {
    id: 'software-troubleshooting',
    categoryId: 'troubleshooting',
    name: 'Software Troubleshooting',
    description: 'Identifikasi dan perbaikan error sistem, crash aplikasi, atau konflik modul modifikasi.',
    price: 50000,
    priceType: 'starting',
    priceLabel: 'Rp50.000+',
  },
  {
    id: 'software-recovery',
    categoryId: 'troubleshooting',
    name: 'Software Recovery',
    description: 'Pemulihan sistem dari kondisi softbrick, stuck fastboot, atau gagal flashing firmware.',
    price: 65000,
    priceType: 'starting',
    priceLabel: 'Rp65.000+',
  },

  // BUNDLING PACKAGE
  {
    id: 'bundle-root',
    categoryId: 'bundling',
    name: 'HK-Z Root Package',
    description: 'Paket praktis untuk akses root lengkap dengan verifikasi status dan kestabilan sistem.',
    includes: 'Root + Verification',
    price: 70000,
    priceType: 'fixed',
    priceLabel: 'Rp70.000',
  },
  {
    id: 'bundle-performance',
    categoryId: 'bundling',
    name: 'HK-Z Performance',
    description: 'Kombinasi pembersihan bloatware dan tuning sistem untuk performa harian lebih ringan.',
    includes: 'Debloat + Optimization',
    price: 65000,
    priceType: 'fixed',
    priceLabel: 'Rp65.000',
  },
  {
    id: 'bundle-full',
    categoryId: 'bundling',
    name: 'Full Package',
    description: 'Setup lengkap dari pemasangan recovery, migrasi custom ROM, hingga aktivasi root.',
    includes: 'Custom ROM + Root + Recovery',
    price: 280000,
    priceType: 'fixed',
    priceLabel: 'Rp280.000',
  },
  {
    id: 'bundle-full-mod',
    categoryId: 'bundling',
    name: 'HK-Z Full Modification',
    description: 'Solusi modifikasi terpadu mencakup root, pemasangan modul, dan optimasi menyeluruh.',
    includes: 'Root + Module + Optimization',
    price: 100000,
    priceType: 'fixed',
    priceLabel: 'Rp100.000',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Professional Service',
    description:
      'Pengerjaan Android modification dengan pendekatan teknis dan terstruktur.',
  },
  {
    number: '02',
    title: 'Remote Assistance',
    description:
      'Layanan praktis menggunakan AnyDesk dan RustDesk tanpa perlu mengirim perangkat.',
  },
  {
    number: '03',
    title: 'Free Initial Diagnosis',
    description:
      'Konsultasi dan diagnosis awal gratis sebelum Anda memutuskan pengerjaan.',
  },
  {
    number: '04',
    title: 'Transparent Pricing',
    description:
      'Estimasi harga jelas sebelum pengerjaan dimulai dan dikonfirmasi admin.',
  },
  {
    number: '05',
    title: 'Technical Support',
    description:
      'Bantuan untuk kebutuhan modifikasi dan pemulihan software Android.',
  },
];

export const WORKING_PROCESS_STEPS = [
  {
    step: 1,
    number: '01',
    title: 'Submit Request',
    description: 'Pelanggan mengisi informasi perangkat, layanan yang dibutuhkan, dan kendala.',
    detail: 'Data terstruktur membantu mempercepat proses pengecekan kompatibilitas perangkat.',
  },
  {
    step: 2,
    number: '02',
    title: 'Initial Diagnosis',
    description: 'Admin melakukan pemeriksaan awal terhadap kondisi software dan bootloader.',
    detail: 'Tahap ini gratis untuk memastikan tindakan teknis yang paling aman dan sesuai.',
  },
  {
    step: 3,
    number: '03',
    title: 'Price Confirmation',
    description: 'Estimasi dan biaya final dikonfirmasi secara transparan sebelum pengerjaan.',
    detail: 'Tidak ada biaya tersembunyi. Pengerjaan dimulai setelah kedua pihak setuju.',
  },
  {
    step: 4,
    number: '04',
    title: 'Remote Connection',
    description: 'Pelanggan terhubung menggunakan AnyDesk atau RustDesk melalui PC / laptop.',
    detail: 'Pastikan koneksi internet stabil dan kabel data dalam kondisi baik.',
  },
  {
    step: 5,
    number: '05',
    title: 'Service Execution',
    description: 'Proses modifikasi, flashing, atau perbaikan software dilakukan secara bertahap.',
    detail: 'Anda dapat memantau seluruh proses secara langsung dari layar perangkat Anda.',
  },
  {
    step: 6,
    number: '06',
    title: 'Final Verification',
    description: 'Pemeriksaan hasil akhir, kestabilan booting, dan konfirmasi kepada pelanggan.',
    detail: 'Sesi selesai setelah fungsi utama dan modifikasi yang diminta terverifikasi.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Apakah layanan dilakukan secara remote?',
    answer:
      'Ya. Seluruh layanan HK-Z LAB dilakukan secara remote melalui AnyDesk atau RustDesk dengan pendampingan langsung selama sesi berlangsung. Anda tidak perlu mengirim perangkat fisik.',
  },
  {
    question: 'Apakah harus menggunakan PC atau laptop?',
    answer:
      'Untuk layanan flashing, unlock bootloader, pemasangan custom recovery, root, dan pemulihan bootloop umumnya wajib menggunakan PC atau laptop Windows beserta kabel USB data yang stabil. Untuk konsultasi awal saja cukup menggunakan smartphone.',
  },
  {
    question: 'Apakah semua tipe Android didukung?',
    answer:
      'Tidak semua model dan chipset memiliki dukungan bootloader unlock, recovery, atau firmware yang sama. Kompatibilitas perangkat Anda akan diperiksa terlebih dahulu saat diagnosis awal sebelum pengerjaan disetujui.',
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
      'Lampirkan informasi kapan bootloop mulai terjadi, apa yang terakhir diubah (misalnya update atau modul tertentu), serta apakah perangkat masih dapat masuk ke Recovery atau Fastboot mode. Selama bukan kerusakan hardware, pemulihan software umumnya dapat diupayakan.',
  },
  {
    question: 'Berapa lama proses pengerjaan?',
    answer:
      'Durasi sangat bergantung pada jenis layanan, kecepatan internet untuk pengunduhan file firmware, serta kondisi perangkat. Pengerjaan ringan seperti root atau debloat biasanya jauh lebih singkat dibanding instalasi ulang firmware berukuran besar atau penanganan softbrick.',
  },
  {
    question: 'Apakah harga sudah termasuk semua kebutuhan?',
    answer:
      'Harga pada katalog merupakan estimasi biaya jasa pengerjaan. Apabila ada kasus dengan tingkat kesulitan khusus, layanan berlabel (+), atau Port ROM (By Quotation), harga final akan dikonfirmasi oleh admin sebelum sesi dimulai.',
  },
];
