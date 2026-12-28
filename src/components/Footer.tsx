import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA, CURRENT_YEAR } from '../data';
import { LiveClock } from './MotionPrimitives';

interface FooterProps {
  onNavigate: (view: string) => void;
  lang: Language;
  onLangToggle: (lang: Language) => void;
}

export default function Footer({ onNavigate, lang, onLangToggle }: FooterProps) {
  const t = LOCALIZED_DATA[lang].footer;
  const navTexts = LOCALIZED_DATA[lang].nav;

  return (
    <footer
      id="app-footer"
      className="w-full bg-[#0E0E0D] text-[#F3F3EF] border-t border-[#232320] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">

        {/* Top hairline metadata grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10">
          <div className="md:col-span-5 py-12 md:pr-10 md:border-r border-white/10 space-y-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#C4FF26]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] animate-pulse" />
              <span>{lang === 'vi' ? `Sẵn sàng nhận dự án ${CURRENT_YEAR}` : `Available for projects in ${CURRENT_YEAR}`}</span>
            </div>
            <p className="text-sm text-[#A8A8A0] leading-relaxed max-w-sm">
              {t.about}
            </p>
            <div className="flex items-center gap-2 pt-2">
              {[
                { href: 'https://zalo.me/0362592858', label: 'ZALO' },
                { href: 'https://www.facebook.com/buiquangminh30', label: 'FACEBOOK' },
                { href: 'mailto:bqminh30@gmail.com', label: 'EMAIL' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="px-3 py-1.5 border border-white/15 hover:border-[#C4FF26] hover:text-[#C4FF26] text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-[#D4D4CC] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 py-10 md:py-12 md:px-8 border-t md:border-t-0 md:border-r border-white/10">
            <h4 className="font-mono text-xs text-[#8E8E86] uppercase tracking-[0.1em] mb-5">
              {t.quickLinks}
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { id: 'home', label: navTexts.home },
                { id: 'services', label: navTexts.services },
                { id: 'projects', label: navTexts.projects },
                { id: 'contact', label: navTexts.contact },
              ].map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="group inline-flex items-center gap-1.5 text-[#D4D4CC] hover:text-[#C4FF26] transition-colors"
                  >
                    <span className="link-underline">{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 py-10 md:py-12 md:px-8 border-t md:border-t-0 md:border-r border-white/10 space-y-4">
            <h4 className="font-mono text-xs text-[#8E8E86] uppercase tracking-[0.1em]">
              {lang === 'vi' ? 'Liên hệ trực tiếp' : 'Direct line'}
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:bqminh30@gmail.com"
                className="block text-[#F3F3EF] hover:text-[#C4FF26] font-mono text-[13px] transition-colors"
              >
                bqminh30@gmail.com
              </a>
              <a
                href="tel:+84362592858"
                className="block text-[#D4D4CC] hover:text-[#C4FF26] font-mono text-[13px] transition-colors"
              >
                +84 (362) 592 858
              </a>
              <p className="text-[13px] text-[#A8A8A0] leading-relaxed pt-1">
                Số 47 Ngách 61/4 Phố Lạc Trung, Vĩnh Tuy, Hà Nội
              </p>
            </div>
          </div>

          <div className="md:col-span-2 py-10 md:py-12 md:pl-8 border-t md:border-t-0 border-white/10 space-y-4">
            <h4 className="font-mono text-xs text-[#8E8E86] uppercase tracking-[0.1em]">
              {t.language}
            </h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onLangToggle('vi')}
                className={`px-3 py-2 text-left text-xs font-medium border transition-colors ${
                  lang === 'vi'
                    ? 'border-[#C4FF26] bg-[#C4FF26] text-[#0E0E0D] font-semibold'
                    : 'border-white/15 text-[#A8A8A0] hover:text-white hover:border-white/40'
                }`}
              >
                Tiếng Việt
              </button>
              <button
                onClick={() => onLangToggle('en')}
                className={`px-3 py-2 text-left text-xs font-medium border transition-colors ${
                  lang === 'en'
                    ? 'border-[#C4FF26] bg-[#C4FF26] text-[#0E0E0D] font-semibold'
                    : 'border-white/15 text-[#A8A8A0] hover:text-white hover:border-white/40'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>

        {/* Giant Editorial Wordmark */}
        <div className="py-8 sm:py-12 border-b border-white/10 select-none overflow-hidden">
          <p className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.9] text-[8.8vw] sm:text-[7.2vw] lg:text-[6.2rem] text-[#F3F3EF] whitespace-nowrap">
            QUANG MINH GROUP<span className="text-[#C4FF26]">.</span>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-[#8E8E86]">
          <p>{t.copyright}All rights reserved.</p>
          <LiveClock className="text-[#A8A8A0]" />
        </div>

      </div>
    </footer>
  );
}
