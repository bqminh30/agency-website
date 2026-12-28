import React, { useState, useEffect } from 'react';
import { Trash } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';
import ContactForm from '../components/ContactForm';
import { MaskedReveal } from '../components/MotionPrimitives';

interface ContactViewProps {
  lang: Language;
}

export default function ContactView({ lang }: ContactViewProps) {
  const c = LOCALIZED_DATA[lang].contactPage;
  const [draftRequests, setDraftRequests] = useState<any[]>([]);

  const loadDrafts = () => {
    try {
      const saved = localStorage.getItem('qmg_quotes_drafts');
      if (saved) setDraftRequests(JSON.parse(saved));
      else setDraftRequests([]);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadDrafts();
    const interval = setInterval(loadDrafts, 1500);
    return () => clearInterval(interval);
  }, []);

  const clearRequest = (id: string) => {
    const updated = draftRequests.filter(item => item.id !== id);
    localStorage.setItem('qmg_quotes_drafts', JSON.stringify(updated));
    setDraftRequests(updated);
  };

  return (
    <div id="contact-page-container" className="bg-[#F3F3EF] text-[#111110] studio-grid min-h-[70vh]">
      <section id="contact-grid-section" className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFAF7] border border-[#111110]/20 text-xs font-mono text-[#111110] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] ring-1 ring-[#111110]" />
              <span>04 / {lang === 'vi' ? 'Liên hệ' : 'Contact'} — SLA &lt; 24h</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.3rem] tracking-[-0.025em] leading-[1.2]">
              <MaskedReveal immediate>{c.title}</MaskedReveal>
              <MaskedReveal immediate delay={0.1} className="mt-2">
                <span className="inline-block bg-[#C4FF26] text-[#0E0E0D] px-2.5 py-0.5 leading-[1.15]">{c.titleSuffix}</span>
              </MaskedReveal>
            </h1>
            <p className="text-[15px] sm:text-base text-[#454540] leading-[1.7]">
              {c.subtitle}
            </p>

            <div className="divide-y divide-[#D4D4CC] border-y border-[#D4D4CC]">
              <div className="py-5 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5F58] block">{c.emailLabel}</span>
                <a href="mailto:bqminh30@gmail.com" className="font-mono text-sm font-semibold text-[#111110] link-underline">
                  bqminh30@gmail.com
                </a>
                <p className="text-xs text-[#5F5F58]">{lang === 'vi' ? 'Cam kết phản hồi dưới 1h' : 'SLA response under 24h'}</p>
              </div>
              <div className="py-5 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5F58] block">{c.phoneLabel}</span>
                <a href="tel:+84362592858" className="font-mono text-sm font-semibold text-[#111110] link-underline">
                  +84 (362) 592 858
                </a>
                <p className="text-xs text-[#5F5F58]">Mon - Sun, 6:00 - 20:00 (GMT+7)</p>
              </div>
              <div className="py-5 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5F58] block">{c.addressLabel}</span>
                <p className="text-sm text-[#454540] leading-relaxed">
                  Số 47 Ngách 61/4 Phố Lạc Trung, Phường Vĩnh Tuy, TP Hà Nội, Việt Nam
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5F5F58]">
                {c.followUs}
              </h4>
              <div className="flex flex-wrap gap-2">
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
                    className="px-4 py-2 border border-[#111110]/25 hover:border-[#111110] hover:bg-[#111110] hover:text-[#C4FF26] font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7">
            <ContactForm lang={lang} />
          </div>
        </div>
      </section>

      {draftRequests.length > 0 && (
        <section id="submissions-drafts-history" className="max-w-[1440px] mx-auto px-4 sm:px-8 border-t border-[#D4D4CC] py-14">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#111110]">
              {lang === 'vi' ? 'Lịch sử yêu cầu (Local)' : 'Local Requests Queue'}
            </h3>
            <span className="px-2.5 py-1 bg-[#111110] text-[#C4FF26] font-mono text-[10px] font-bold">
              {draftRequests.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#D4D4CC] bg-[#D4D4CC] gap-px">
            {draftRequests.map(req => (
              <div key={req.id} className="p-6 bg-[#FAFAF7] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-base text-[#111110]">{req.name}</span>
                  <button
                    onClick={() => clearRequest(req.id)}
                    className="text-[#5F5F58] hover:text-rose-600 transition"
                    title="Delete entry"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="font-mono text-xs text-[#5F5F58]">{req.email}</p>
                <p className="text-xs text-[#454540] italic">&ldquo;{req.message || 'No remarks.'}&rdquo;</p>
                <div className="flex items-center justify-between pt-3 border-t border-[#D4D4CC] font-mono text-[10px] uppercase tracking-[0.14em] text-[#5F5F58]">
                  <span>{req.date}</span>
                  <span className="text-[#111110] font-semibold">{req.service}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
