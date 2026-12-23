import { useState, useCallback, useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfoPages } from './components/InfoPages';
import { ConsultationChatbot } from './components/ConsultationChatbot';
import { Footer } from './components/Footer';
import { PageId } from './types';
import { useLanguage } from './i18n/LanguageContext';

interface ToastState {
  message: string;
  variant: 'success' | 'error';
}

const VALID_PAGES: PageId[] = ['home', 'about', 'info', 'guide', 'faq', 'terms'];

function resolvePageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '').toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

export function App() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState<PageId>(() => resolvePageFromHash());
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(resolvePageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F8FAFC] flex flex-col">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <Hero onStartConsultation={() => setChatOpen(true)} />
        ) : (
          <InfoPages
            page={activePage}
            onBackHome={() => handleNavigate('home')}
            onStartConsultation={() => setChatOpen(true)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ConsultationChatbot
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onNotify={handleNotify}
      />

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 left-4 sm:left-auto z-[60] sm:max-w-sm rounded-xl border border-slate-700 bg-[#111827]/98 backdrop-blur-md p-3.5 shadow-xl flex items-start gap-2.5"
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
