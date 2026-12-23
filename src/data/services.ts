import { ServiceCategory, ServiceItem } from '../types';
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

/**
 * Internal hidden service catalog — used solely by the local consultation
 * engine to compute transparent cost estimates (never rendered as a storefront).
 */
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
    description: 'Instalasi dan pembaruan custom ROM sesuai kompatibilitas perangkat.',
  },
  {
    id: 'troubleshooting',
    label: 'Troubleshooting',
    shortLabel: 'Troubleshoot',
    description: 'Diagnosis awal gratis dan pemulihan perangkat bootloop atau error sistem.',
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
    priceLabel: 'Mulai Rp50.000',
  },
  {
    id: 'software-troubleshooting',
    categoryId: 'troubleshooting',
    name: 'Software Troubleshooting',
    description: 'Identifikasi dan perbaikan error sistem, crash aplikasi, atau konflik modul modifikasi.',
    price: 50000,
    priceType: 'starting',
    priceLabel: 'Mulai Rp50.000',
  },
  {
    id: 'software-recovery',
    categoryId: 'troubleshooting',
    name: 'Software Recovery',
    description: 'Pemulihan sistem dari kondisi softbrick, stuck fastboot, atau gagal flashing firmware.',
    price: 65000,
    priceType: 'starting',
    priceLabel: 'Mulai Rp65.000',
  },
];
