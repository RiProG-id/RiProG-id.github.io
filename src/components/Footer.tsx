import React from 'react';
import { CONTACT } from '../data/services';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#080B12] pb-20 md:pb-12 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div className="space-y-1.5">
            <p className="text-base font-bold tracking-tight text-white">
              {CONTACT.brand} © 2026
            </p>
            <p className="text-sm text-slate-400">
              Android Modification &amp; Repair.
            </p>
            <p className="text-sm text-slate-300 font-medium">
              {CONTACT.tagline}
            </p>
            <p className="text-xs text-slate-500 pt-1">
              Remote Service — AnyDesk / RustDesk.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('request')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Request
            </button>
            <button
              type="button"
              onClick={() => onNavigate('process')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Process
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Contact
            </button>
          </nav>
        </div>

        <p className="pt-6 text-xs leading-relaxed text-slate-500 max-w-3xl">
          All services are performed with customer authorization. Service
          outcomes depend on device compatibility, firmware availability, and
          device condition.
        </p>
      </div>
    </footer>
  );
};
