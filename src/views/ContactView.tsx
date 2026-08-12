import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Globe, Command, Award, Trash } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';
import ContactForm from '../components/ContactForm';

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
    <div id="contact-page-container" className="space-y-16 pb-20 animate-fade-in bg-white">

      {/* Primary Split Contact Grid */}
      <section id="contact-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
             
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 tracking-tight leading-none">
                {c.title}{' '}
                <span className="bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-400 bg-clip-text text-transparent">
                  {c.titleSuffix}
                </span>
              </h1>
              <p className="text-sm sm:text-md text-slate-500 leading-relaxed">
                {c.subtitle}
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6 pt-4 border-t border-slate-200">

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    {c.emailLabel}
                  </h4>
                  <a href="mailto:bqminh30@gmail.com" className="text-sm font-medium font-mono text-slate-900 hover:text-blue-800 transition-colors">
                    bqminh30@gmail.com
                  </a>
                  <p className="text-[11px] text-slate-400">{lang === 'vi' ? 'Cam kết phản hồi dưới 1h' : 'SLA response under 24h'}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    {c.phoneLabel}
                  </h4>
                  <p className="text-sm font-medium font-mono text-slate-900">
                    +84 (362) 592 858
                  </p>
                  <p className="text-[11px] text-slate-400">Mon - Sun, 6:00 - 20:00 (GMT+7)</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    {c.addressLabel}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'vi'
                      ? 'Số 47 Ngách 61/4 Phố Lạc Trung, Phường Vĩnh Tuy, TP Hà Nội, Việt Nam'
                      : 'Số 47 Ngách 61/4 Phố Lạc Trung, Phường Vĩnh Tuy, TP Hà Nội, Việt Nam'}
                  </p>
                </div>
              </div>

            </div>

            {/* Social Follow Bar */}
            <div className="space-y-3 pt-6 border-t border-slate-200">
              <h4 className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-mono">
                {c.followUs}
              </h4>
              <div className="flex gap-3 flex-wrap">
                {/* Zalo */}
                <a
                  href="https://zalo.me/0362592858"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-blue-600 bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-900 rounded-lg text-xs font-mono transition-all shadow-sm"
                >
                  <img src="/assets/images/logo/zalo.png" alt="Zalo" className="w-4 h-4 object-contain" />
                  <span>Zalo</span>
                </a>
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/buiquangminh30"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-blue-600 bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-900 rounded-lg text-xs font-mono transition-all shadow-sm"
                >
                  <img src="/assets/images/logo/facebook.png" alt="Facebook" className="w-4 h-4 object-contain" />
                  <span>Facebook</span>
                </a>
                {/* Email */}
                <a
                  href="mailto:bqminh30@gmail.com"
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-blue-600 bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-900 rounded-lg text-xs font-mono transition-all shadow-sm"
                >
                  <img src="/assets/images/logo/email.png" alt="Email" className="w-4 h-4 object-contain" />
                  <span>Email</span>
                </a>
                {[
                  { icon: Globe, label: 'Website' },
                  { icon: Command, label: 'GitHub' },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <button
                      key={i}
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-blue-600 bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-900 rounded-lg text-xs font-mono transition-all shadow-sm"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{social.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <ContactForm lang={lang} />
          </div>

        </div>
      </section>

      {/* Submitted requests history */}
      {draftRequests.length > 0 && (
        <section id="submissions-drafts-history" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200 pt-12">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-800" />
                <h3 className="text-md font-mono text-slate-900 uppercase tracking-wider">
                  {lang === 'vi' ? 'Lịch sử yêu cầu tư vấn (Trình duyệt)' : 'Incoming Requests Queue (Local)'}
                </h3>
              </div>
              <span className="text-[10px] bg-blue-50 text-blue-900 font-mono px-2 py-0.5 rounded border border-blue-200">
                {draftRequests.length} {lang === 'vi' ? 'Bản ghi' : 'Leads'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draftRequests.map((req) => (
                <div key={req.id} className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 flex flex-col justify-between shadow-sm">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">{req.name}</span>
                      <button
                        onClick={() => clearRequest(req.id)}
                        className="text-slate-400 hover:text-rose-500 transition"
                        title="Delete entry"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs font-mono text-blue-800">{req.email}</p>
                    <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded border border-slate-100 italic line-clamp-2">
                      &ldquo;{req.message || 'No remarks provided.'}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] font-mono">
                    <span className="text-slate-400">{req.date}</span>
                    <span className="text-blue-800 font-semibold">{req.service}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
