import React, { useState } from 'react';
import { Menu, X, Globe, ChevronDown, Calculator } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  lang: Language;
  onLangToggle: (lang: Language) => void;
  onOpenQuote: () => void;
}

export default function Header({ currentView, onNavigate, lang, onLangToggle, onOpenQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = LOCALIZED_DATA[lang].nav;

  const navItems = [
    { id: 'home', label: t.home },
    { id: 'services', label: t.services },
    { id: 'projects', label: t.projects },
    { id: 'contact', label: t.contact },
  ];

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Brand */}
          <div id="header-logo" className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <img
              src="/assets/images/logo/qmg.png"
              alt="Quang Minh Group Logo"
              className="w-10 h-10 object-contain"
            />
            <div>
              <span className="font-display font-bold text-lg tracking-wider text-slate-900">
                QUANG MINH
              </span>
              <span className="block text-[9px] font-mono text-blue-800 tracking-widest uppercase leading-none">
                GROUP
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  currentView === item.id
                    ? 'text-slate-900 bg-slate-100 font-semibold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
                {currentView === item.id && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-500" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions panel */}
          <div className="hidden md:flex items-center gap-4">

            {/* Language Selector Dropdown */}
            <div id="language-picker" className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-500 hover:text-slate-900 hover:border-slate-300 transition"
              >
                <Globe className="w-4 h-4" />
                <span className="font-mono text-xs uppercase">{lang}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-lg border border-slate-200 bg-white p-1 shadow-xl z-50 animate-drop-in">
                  <button
                    onClick={() => { onLangToggle('vi'); setLangDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md ${
                      lang === 'vi' ? 'bg-blue-50 text-blue-800 font-medium' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tiếng Việt
                  </button>
                  <button
                    onClick={() => { onLangToggle('en'); setLangDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md ${
                      lang === 'en' ? 'bg-blue-50 text-blue-800 font-medium' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* Quote CTA Trigger */}
            <button
              onClick={onOpenQuote}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 shadow-md shadow-blue-200 active:scale-95 transition-all"
            >
              <Calculator className="w-4 h-4" />
              <span>{t.getQuote}</span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => onLangToggle(lang === 'vi' ? 'en' : 'vi')}
              className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 bg-white"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:border-slate-300 transition"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-md font-medium transition ${
                currentView === item.id
                  ? 'bg-blue-50 text-blue-800 font-semibold border-l-2 border-blue-500'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
            <button
              onClick={() => { onOpenQuote(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 transition"
            >
              <Calculator className="w-4 h-4" />
              {t.getQuote}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
