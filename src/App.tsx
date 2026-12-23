import { useMemo, useState, useCallback, useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ServiceRequestForm } from './components/ServiceRequestForm';
import { WhyChoose } from './components/WhyChoose';
import { WorkingProcess } from './components/WorkingProcess';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { OrderFormData } from './types';
import { calculatePrice, INITIAL_FORM_DATA } from './utils/orderUtils';
import { useLanguage } from './i18n/LanguageContext';

interface ToastState {
  message: string;
  variant: 'success' | 'error';
}

export function App() {
  const { t } = useLanguage();
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [formData, setFormData] = useState<OrderFormData>(INITIAL_FORM_DATA);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const calculation = useMemo(
    () => calculatePrice(selectedServiceIds, t),
    [selectedServiceIds, t]
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleNotify = useCallback(
    (message: string, variant: 'success' | 'error' = 'success') => {
      setToast({ message, variant });
    },
    []
  );

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === 'top') return;
    const timer = window.setTimeout(() => {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      window.history.replaceState(null, '', `#${sectionId}`);
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleService = useCallback(
    (serviceId: string) => {
      setSelectedServiceIds((prev) => {
        const exists = prev.includes(serviceId);
        if (exists) {
          return prev.filter((id) => id !== serviceId);
        }
        return [...prev, serviceId];
      });
      if (showSummary) {
        setShowSummary(false);
      }
    },
    [showSummary]
  );

  const handleClearServices = useCallback(() => {
    setSelectedServiceIds([]);
    if (showSummary) {
      setShowSummary(false);
    }
  }, [showSummary]);

  const handleFieldChange = useCallback(
    <K extends keyof OrderFormData>(field: K, value: OrderFormData[K]) => {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    []
  );

  const handleProceedToRequest = useCallback(() => {
    setShowSummary(false);
    setCurrentStep(1);
    scrollToSection('request');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F8FAFC] flex flex-col">
      <Navbar
        selectedCount={selectedServiceIds.length}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <Hero
          onExploreServices={() => scrollToSection('services')}
          onRequestService={() => scrollToSection('request')}
        />

        <ServiceCatalog
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onProceedToRequest={handleProceedToRequest}
          priceCalc={calculation}
        />

        <ServiceRequestForm
          formData={formData}
          selectedServiceIds={selectedServiceIds}
          currentStep={currentStep}
          showSummary={showSummary}
          calculation={calculation}
          onFieldChange={handleFieldChange}
          onToggleService={handleToggleService}
          onClearServices={handleClearServices}
          onStepChange={setCurrentStep}
          onShowSummary={setShowSummary}
          onNotify={handleNotify}
        />

        <WhyChoose />

        <WorkingProcess />

        <FAQ />

        <Contact onRequestService={() => scrollToSection('request')} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <FloatingActions
        selectedCount={selectedServiceIds.length}
        totalLabel={calculation.totalLabel}
        onRequestService={() => scrollToSection('request')}
      />

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-20 right-4 left-4 md:left-auto z-50 md:max-w-sm rounded-xl border border-slate-700 bg-[#111827]/98 backdrop-blur-md p-3.5 shadow-xl flex items-start gap-2.5"
        >
          {toast.variant === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
          )}
          <p className="text-xs leading-relaxed text-slate-200 flex-1">
            {toast.message}
          </p>
          <button
            type="button"
            aria-label={t.toast.closeAria}
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
