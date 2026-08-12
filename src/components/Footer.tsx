import React from 'react';
import { Globe, Heart } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';

interface FooterProps {
  onNavigate: (view: string) => void;
  lang: Language;
  onLangToggle: (lang: Language) => void;
}

export default function Footer({ onNavigate, lang, onLangToggle }: FooterProps) {
  const t = LOCALIZED_DATA[lang].footer;
  const navTexts = LOCALIZED_DATA[lang].nav;

  return (
    <footer id="app-footer" className="w-full bg-slate-50 border-t border-slate-200 text-slate-500 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">

          {/* Column 1: Brand & Social */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <img
                src="/assets/images/logo/qmg.png"
                alt="Quang Minh Group Logo"
                className="w-8 h-8 rounded-lg object-contain"
              />
              <span className="font-display font-semibold text-slate-900 tracking-widest text-md">
                QUANG MINH GROUP
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              {t.about}
            </p>

            {/* Social icons using real PNGs */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://zalo.me/0362592858"
                target="_blank"
                rel="noopener noreferrer"
                title="Zalo: 0362592858"
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:border-blue-600 hover:shadow-sm transition"
              >
                <img src="/assets/images/logo/zalo.png" alt="Zalo" className="w-5 h-5 object-contain" />
              </a>
              <a
                href="https://www.facebook.com/buiquangminh30"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:border-blue-600 hover:shadow-sm transition"
              >
                <img src="/assets/images/logo/facebook.png" alt="Facebook" className="w-5 h-5 object-contain" />
              </a>
              <a
                href="mailto:bqminh30@gmail.com"
                title="Email"
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:border-blue-600 hover:shadow-sm transition"
              >
                <img src="/assets/images/logo/email.png" alt="Email" className="w-5 h-5 object-contain" />
              </a>
            </div>
          </div>

          {/* Column 2: Danh Mục */}
          <div>
            <h4 className="font-display font-semibold text-slate-900 text-sm uppercase tracking-wider mb-4">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'home', label: navTexts.home },
                { id: 'services', label: navTexts.services },
                { id: 'projects', label: navTexts.projects },
                { id: 'contact', label: navTexts.contact },
              ].map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-500 hover:text-blue-800 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Language */}
          <div>
            <h4 className="font-display font-semibold text-slate-900 text-sm uppercase tracking-wider mb-4">
              {t.language}
            </h4>
            <div className="flex flex-col items-start gap-2">
              <button
                onClick={() => onLangToggle('vi')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  lang === 'vi'
                    ? 'bg-blue-50 text-blue-800 border border-blue-200 font-medium'
                    : 'text-slate-400 border border-transparent hover:text-slate-900'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{t.vietnamese}</span>
              </button>
              <button
                onClick={() => onLangToggle('en')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  lang === 'en'
                    ? 'bg-blue-50 text-blue-800 border border-blue-200 font-medium'
                    : 'text-slate-400 border border-transparent hover:text-slate-900'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{t.english}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-1">
            <span>Bản quyền thuộc về Quang Minh Group</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
