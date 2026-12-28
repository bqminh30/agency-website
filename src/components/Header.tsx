import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';
import { LiveClock, EDITORIAL_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  lang: Language;
  onLangToggle: (lang: Language) => void;
  onOpenQuote: () => void;
}

export default function Header({
  currentView,
  onNavigate,
  lang,
  onLangToggle,
  onOpenQuote,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = LOCALIZED_DATA[lang].nav;

  const navItems = [
    { id: 'home', label: t.home, code: '01' },
    { id: 'services', label: t.services, code: '02' },
    { id: 'projects', label: t.projects, code: '03' },
    { id: 'contact', label: t.contact, code: '04' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="app-header"
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F3F3EF] border-[#111110]/20'
          : 'bg-[#F3F3EF] border-[#D4D4CC]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand + Live HUD */}
          <div className="flex items-center gap-6">
            <button
              id="header-logo"
              type="button"
              className="flex items-center gap-2.5 text-left group"
              onClick={() => handleNavClick('home')}
            >
              <img
                src="/assets/images/logo/qmg.png"
                alt="Quang Minh Group Logo"
                className="w-7 h-7 object-contain grayscale contrast-125 group-hover:grayscale-0 transition duration-300"
              />
              <span className="font-display font-bold text-[15px] tracking-[-0.01em] text-[#111110]">
                Quang Minh Group
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-2 pl-6 border-l border-[#D4D4CC] text-xs font-mono text-[#5F5F58]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] ring-1 ring-[#111110]/40 animate-pulse" />
              <LiveClock />
            </div>
          </div>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-7">
            {navItems.map(item => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center gap-1.5 py-1 text-sm transition-colors ${
                    active ? 'text-[#111110] font-semibold' : 'text-[#5F5F58] font-medium hover:text-[#111110]'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                    active ? 'bg-[#C4FF26] ring-1 ring-[#111110] opacity-100' : 'opacity-0'
                  }`} />
                  <span className="link-underline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center border border-[#D4D4CC] text-xs font-mono font-medium">
              <button
                onClick={() => onLangToggle('vi')}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === 'vi' ? 'bg-[#111110] text-[#C4FF26]' : 'text-[#5F5F58] hover:text-[#111110]'
                }`}
              >
                VI
              </button>
              <button
                onClick={() => onLangToggle('en')}
                className={`px-2.5 py-1.5 border-l border-[#D4D4CC] transition-colors ${
                  lang === 'en' ? 'bg-[#111110] text-[#C4FF26]' : 'text-[#5F5F58] hover:text-[#111110]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={onOpenQuote}
              data-cursor="OPEN"
              className="btn-sweep inline-flex items-center gap-2 px-4 py-2 bg-[#111110] text-[#F3F3EF] hover:text-[#0E0E0D] border border-[#111110] text-[13px] font-semibold transition-colors duration-300"
            >
              <span>{t.getQuote}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => onLangToggle(lang === 'vi' ? 'en' : 'vi')}
              className="px-2.5 py-1.5 border border-[#D4D4CC] text-[10px] font-mono font-bold uppercase text-[#111110]"
            >
              {lang}
            </button>
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle menu"
              className="p-2 border border-[#111110] bg-[#111110] text-[#C4FF26]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Curtain Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="md:hidden overflow-hidden border-t border-[#111110]/20 bg-[#0E0E0D] text-[#F3F3EF]"
          >
            <div className="px-5 py-6 space-y-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full flex items-center justify-between py-3.5 border-b border-white/10 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#C4FF26]">{item.code}</span>
                    <span className="font-display text-lg font-semibold uppercase tracking-wide">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className={`w-4 h-4 ${currentView === item.id ? 'text-[#C4FF26]' : 'text-white/40'}`} />
                </button>
              ))}
              <button
                onClick={() => { onOpenQuote(); setMobileMenuOpen(false); }}
                className="w-full mt-5 py-3.5 bg-[#C4FF26] text-[#0E0E0D] font-mono text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                <span>{t.getQuote}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
