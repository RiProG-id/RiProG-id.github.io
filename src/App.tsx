import { useCallback, useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfoPages from './components/InfoPages';
import Footer from './components/Footer';
import ConsultationChatbot from './components/ConsultationChatbot';
import { ConsultationAnswers, ConsultationStepId, PageId } from './types';
import { INITIAL_CONSULTATION_ANSWERS } from './utils/consultationEngine';
import { Maximize2, MessageSquareText } from 'lucide-react';

const VALID_PAGES: PageId[] = ['home', 'about', 'info', 'guide', 'faq', 'terms'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'home';
}

function AppShell() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [chatModalOpen, setChatModalOpen] = useState(false);

  // Lifted consultation state preserves progress seamlessly between embedded workbench,
  // expanded fullscreen modal, and secondary info pages.
  const [answers, setAnswers] = useState<ConsultationAnswers>(INITIAL_CONSULTATION_ANSWERS);
  const [currentStep, setCurrentStep] = useState<ConsultationStepId>('goal');
  const [hasIntroduced, setHasIntroduced] = useState(false);

  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenChatModal = useCallback(() => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setChatModalOpen(true);
  }, []);

  const handleCloseChatModal = useCallback(() => {
    setChatModalOpen(false);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleRestartConsultation = useCallback(() => {
    setAnswers(INITIAL_CONSULTATION_ANSWERS);
    setCurrentStep('goal');
    setHasIntroduced(false);
  }, []);

  const embeddedPlaceholder = (
    <section
      id="assistant-workbench"
      aria-label={t.chat.assistantName}
      className="lab-workbench-frame flex min-h-[420px] flex-col items-center justify-center p-8 text-center lg:min-h-[600px]"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-accent)]">
        <MessageSquareText className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="text-lg font-bold text-[var(--color-ink)]">{t.chat.assistantName}</h2>
      <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
        {t.chat.assistantSubtitle}
      </p>
      <button
        type="button"
        onClick={handleCloseChatModal}
        className="lab-btn-secondary mt-5 h-11 px-4"
      >
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
        <span>{t.ui.collapseAssistant}</span>
      </button>
    </section>
  );

  return (
    <div className="flex min-h-svh flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <a href="#main-content" className="lab-skip-link">
        {t.ui.skipToContent}
      </a>

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
        {activePage === 'home' ? (
          <Hero
            chatSlot={
              chatModalOpen ? (
                embeddedPlaceholder
              ) : (
                <ConsultationChatbot
                  mode="embedded"
                  answers={answers}
                  setAnswers={setAnswers}
                  currentStep={currentStep}
                  setCurrentStep={setCurrentStep}
                  hasIntroduced={hasIntroduced}
                  setHasIntroduced={setHasIntroduced}
                  onRestart={handleRestartConsultation}
                  onToggleExpand={handleOpenChatModal}
                />
              )
            }
          />
        ) : (
          <InfoPages page={activePage} onStartConsultation={handleOpenChatModal} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {chatModalOpen && (
        <ConsultationChatbot
          mode="modal"
          answers={answers}
          setAnswers={setAnswers}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          hasIntroduced={hasIntroduced}
          setHasIntroduced={setHasIntroduced}
          onRestart={handleRestartConsultation}
          onClose={handleCloseChatModal}
        />
      )}
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
