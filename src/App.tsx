import { useState, useCallback, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfoPages } from './components/InfoPages';
import { ConsultationChatbot } from './components/ConsultationChatbot';
import { Footer } from './components/Footer';
import { PageId } from './types';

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
  const [activePage, setActivePage] = useState<PageId>(() => resolvePageFromHash());
  const [chatOpen, setChatOpen] = useState<boolean>(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(resolvePageFromHash());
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
      />
    </div>
  );
}

export default App;
