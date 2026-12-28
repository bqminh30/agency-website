import React, { useState, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Language } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import QuoteChatWidget from './components/QuoteChatWidget';
import {
  BootPreloader,
  ScrollProgressRule,
  StudioCursor,
  EDITORIAL_EASE,
} from './components/MotionPrimitives';
import HomeView from './views/HomeView';
import ServicesView from './views/ServicesView';
import ProjectsView from './views/ProjectsView';
import ContactView from './views/ContactView';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [lang, setLang] = useState<Language>('vi');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [booted, setBooted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('qmg_booted') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const savedLang = localStorage.getItem('qmg_lang');
    if (savedLang === 'vi' || savedLang === 'en') {
      setLang(savedLang as Language);
    }
  }, []);

  const handleBootDone = () => {
    setBooted(true);
    try {
      sessionStorage.setItem('qmg_booted', '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleLangToggle = (selectedLang: Language) => {
    setLang(selectedLang);
    localStorage.setItem('qmg_lang', selectedLang);
  };

  const handleNavigate = (viewId: string) => {
    if (viewId === currentView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentView(viewId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="qmg-app-root"
        className="min-h-screen bg-[#F3F3EF] text-[#111110] font-sans flex flex-col justify-between relative"
      >
        {!booted && <BootPreloader onDone={handleBootDone} />}
        <ScrollProgressRule />
        <StudioCursor />

        <Header
          currentView={currentView}
          onNavigate={handleNavigate}
          lang={lang}
          onLangToggle={handleLangToggle}
          onOpenQuote={() => setIsQuoteOpen(true)}
        />

        <main id="main-content-area" className="flex-grow relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            >
              {currentView === 'home' && (
                <HomeView
                  lang={lang}
                  onNavigate={handleNavigate}
                  onOpenQuote={() => setIsQuoteOpen(true)}
                />
              )}
              {currentView === 'services' && (
                <ServicesView
                  lang={lang}
                  onNavigate={handleNavigate}
                  onOpenQuote={() => setIsQuoteOpen(true)}
                />
              )}
              {currentView === 'projects' && (
                <ProjectsView
                  lang={lang}
                  onOpenQuote={() => setIsQuoteOpen(true)}
                />
              )}
              {currentView === 'contact' && (
                <ContactView lang={lang} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          lang={lang}
          onLangToggle={handleLangToggle}
        />

        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={() => setIsQuoteOpen(false)}
          lang={lang}
        />
        <QuoteChatWidget />
      </div>
    </MotionConfig>
  );
}
