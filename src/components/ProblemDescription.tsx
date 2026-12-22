import React from 'react';
import { DEVICE_CONDITIONS } from '../data/services';
import {
  BootloaderStatus,
  DeviceCondition,
  OrderFormData,
  RootStatus,
  TriStateAnswer,
} from '../types';

interface ProblemDescriptionProps {
  formData: OrderFormData;
  onChange: <K extends keyof OrderFormData>(field: K, value: OrderFormData[K]) => void;
}

const TRI_OPTIONS: TriStateAnswer[] = ['Ya', 'Tidak', 'Tidak yakin'];
const BOOTLOADER_OPTIONS: BootloaderStatus[] = ['Unlocked', 'Locked', 'Tidak yakin'];
const ROOT_OPTIONS: RootStatus[] = ['Rooted', 'Not Rooted', 'Tidak yakin'];

interface SegmentedFieldProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onSelect: (val: T) => void;
}

function SegmentedField<T extends string>({
  label,
  value,
  options,
  onSelect,
}: SegmentedFieldProps<T>) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-300 mb-2">{label}</p>
      <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#0B111E] p-1 border border-slate-800/80">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(opt)}
              aria-pressed={active}
              className={`h-9 rounded-md px-2 text-xs font-medium whitespace-nowrap truncate cursor-pointer transition-colors ${
                active
                  ? 'bg-[#2583FF] text-white'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const ProblemDescription: React.FC<ProblemDescriptionProps> = ({
  formData,
  onChange,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white">
          Step 3 — Problem Description
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Jelaskan kondisi perangkat saat ini untuk membantu proses pemeriksaan
          awal oleh admin.
        </p>
      </div>

      {/* Condition selector */}
      <div>
        <label
          htmlFor="device-condition"
          className="block text-xs font-medium text-slate-300 mb-1.5"
        >
          Kondisi Perangkat Saat Ini
        </label>
        <select
          id="device-condition"
          value={formData.condition}
          onChange={(e) =>
            onChange('condition', e.target.value as DeviceCondition)
          }
          className="lab-input h-11 px-3.5"
        >
          {DEVICE_CONDITIONS.map((condition) => (
            <option
              key={condition}
              value={condition}
              className="bg-[#0B111E] text-white"
            >
              {condition}
            </option>
          ))}
        </select>
      </div>

      {/* Short diagnostic questions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="issue-summary"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Apa kendala HP kamu?
          </label>
          <input
            id="issue-summary"
            type="text"
            value={formData.issueSummary}
            onChange={(e) => onChange('issueSummary', e.target.value)}
            placeholder="Contoh: Bootloop setelah install module / ingin root"
            className="lab-input h-11 px-3.5"
          />
        </div>

        <div>
          <label
            htmlFor="since-when"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Sejak kapan masalah terjadi?
          </label>
          <input
            id="since-when"
            type="text"
            value={formData.sinceWhen}
            onChange={(e) => onChange('sinceWhen', e.target.value)}
            placeholder="Contoh: Kemarin malam / Baru saja / Normal"
            className="lab-input h-11 px-3.5"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="already-tried"
          className="block text-xs font-medium text-slate-300 mb-1.5"
        >
          Apa yang sudah dicoba?
        </label>
        <input
          id="already-tried"
          type="text"
          value={formData.alreadyTried}
          onChange={(e) => onChange('alreadyTried', e.target.value)}
          placeholder="Contoh: Wipe cache, restart paksa, belum mencoba apapun"
          className="lab-input h-11 px-3.5"
        />
      </div>

      {/* Quick device state toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        <SegmentedField
          label="Apakah HP masih bisa masuk homescreen?"
          value={formData.canEnterHomescreen}
          options={TRI_OPTIONS}
          onSelect={(val) => onChange('canEnterHomescreen', val)}
        />
        <SegmentedField
          label="Apakah masih bisa masuk Recovery?"
          value={formData.canEnterRecovery}
          options={TRI_OPTIONS}
          onSelect={(val) => onChange('canEnterRecovery', val)}
        />
        <SegmentedField
          label="Apakah masih bisa masuk Fastboot?"
          value={formData.canEnterFastboot}
          options={TRI_OPTIONS}
          onSelect={(val) => onChange('canEnterFastboot', val)}
        />
        <SegmentedField
          label="Apakah bootloader sudah terbuka?"
          value={formData.bootloaderStatus}
          options={BOOTLOADER_OPTIONS}
          onSelect={(val) => onChange('bootloaderStatus', val)}
        />
        <div className="md:col-span-2 md:max-w-[calc(50%-0.5rem)]">
          <SegmentedField
            label="Apakah perangkat sudah di-root?"
            value={formData.rootStatus}
            options={ROOT_OPTIONS}
            onSelect={(val) => onChange('rootStatus', val)}
          />
        </div>
      </div>

      {/* Detailed textarea */}
      <div>
        <label
          htmlFor="detailed-description"
          className="block text-xs font-medium text-slate-300 mb-1.5"
        >
          Penjelasan Lebih Detail <span className="text-slate-500">(Optional)</span>
        </label>
        <textarea
          id="detailed-description"
          rows={4}
          value={formData.detailedDescription}
          onChange={(e) => onChange('detailedDescription', e.target.value)}
          placeholder="Tuliskan kronologi atau kebutuhan spesifik Anda (misalnya ROM yang diinginkan, modul tertentu, atau pesan error di layar)..."
          className="lab-input p-3.5 resize-y"
        />
      </div>
    </div>
  );
};
