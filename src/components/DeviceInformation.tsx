import React from 'react';
import { DEVICE_BRANDS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { OrderFormData } from '../types';

export type DeviceErrorKey = 'brand' | 'model' | 'androidVersion' | 'currentRom';

interface DeviceInformationProps {
  formData: OrderFormData;
  errors: Partial<Record<DeviceErrorKey, boolean>>;
  onChange: <K extends keyof OrderFormData>(
    field: K,
    value: OrderFormData[K]
  ) => void;
}

export const DeviceInformation: React.FC<DeviceInformationProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const { t } = useLanguage();
  const s1 = t.form.step1;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-white">{s1.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{s1.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* Brand HP */}
        <div>
          <label
            htmlFor="device-brand"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            {s1.brandLabel} <span className="text-[#00D4FF]">*</span>
          </label>
          <select
            id="device-brand"
            value={formData.brand}
            onChange={(e) => onChange('brand', e.target.value)}
            className={`lab-input h-11 px-3.5 ${
              errors.brand ? 'border-rose-500/80' : ''
            }`}
          >
            <option value="" className="bg-[#0B111E] text-slate-400">
              {s1.brandPlaceholder}
            </option>
            {DEVICE_BRANDS.map((brand) => (
              <option
                key={brand}
                value={brand}
                className="bg-[#0B111E] text-white"
              >
                {brand === 'Others' ? s1.othersBrand : brand}
              </option>
            ))}
          </select>
          {errors.brand && (
            <p className="mt-1.5 text-xs text-rose-400">{s1.brandError}</p>
          )}
        </div>

        {/* Model HP */}
        <div>
          <label
            htmlFor="device-model"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            {s1.modelLabel} <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="device-model"
            type="text"
            value={formData.model}
            onChange={(e) => onChange('model', e.target.value)}
            placeholder={s1.modelPlaceholder}
            className={`lab-input h-11 px-3.5 ${
              errors.model ? 'border-rose-500/80' : ''
            }`}
          />
          {errors.model && (
            <p className="mt-1.5 text-xs text-rose-400">{s1.modelError}</p>
          )}
        </div>

        {/* Codename */}
        <div>
          <label
            htmlFor="device-codename"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            {s1.codenameLabel}{' '}
            <span className="text-slate-500">{t.form.optionalTag}</span>
          </label>
          <input
            id="device-codename"
            type="text"
            value={formData.codename}
            onChange={(e) => onChange('codename', e.target.value)}
            placeholder={s1.codenamePlaceholder}
            className="lab-input h-11 px-3.5 font-mono text-sm"
          />
        </div>

        {/* Android Version */}
        <div>
          <label
            htmlFor="android-version"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            {s1.androidLabel} <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="android-version"
            type="text"
            value={formData.androidVersion}
            onChange={(e) => onChange('androidVersion', e.target.value)}
            placeholder={s1.androidPlaceholder}
            className={`lab-input h-11 px-3.5 ${
              errors.androidVersion ? 'border-rose-500/80' : ''
            }`}
          />
          {errors.androidVersion && (
            <p className="mt-1.5 text-xs text-rose-400">{s1.androidError}</p>
          )}
        </div>

        {/* Current ROM */}
        <div>
          <label
            htmlFor="current-rom"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            {s1.romLabel} <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="current-rom"
            type="text"
            value={formData.currentRom}
            onChange={(e) => onChange('currentRom', e.target.value)}
            placeholder={s1.romPlaceholder}
            className={`lab-input h-11 px-3.5 ${
              errors.currentRom ? 'border-rose-500/80' : ''
            }`}
          />
          {errors.currentRom && (
            <p className="mt-1.5 text-xs text-rose-400">{s1.romError}</p>
          )}
        </div>

        {/* Chipset */}
        <div>
          <label
            htmlFor="device-chipset"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            {s1.chipsetLabel}{' '}
            <span className="text-slate-500">{t.form.optionalTag}</span>
          </label>
          <input
            id="device-chipset"
            type="text"
            value={formData.chipset}
            onChange={(e) => onChange('chipset', e.target.value)}
            placeholder={s1.chipsetPlaceholder}
            className="lab-input h-11 px-3.5"
          />
        </div>
      </div>
    </div>
  );
};
