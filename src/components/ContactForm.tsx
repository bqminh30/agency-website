import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';

interface ContactFormProps {
  lang: Language;
}

export default function ContactForm({ lang }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  const t = LOCALIZED_DATA[lang].contactPage.form;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !service) return;

    setStatus('submitting');
    setErrorText('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, message }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.error || 'Gửi form thất bại.');
      }
      setStatus('success');
      setTimeout(() => {
        setName(''); setEmail(''); setService(''); setMessage('');
        setStatus('idle');
      }, 4000);
    } catch (err: any) {
      setErrorText(err?.message || 'Có lỗi khi gửi thông tin.');
      setStatus('error');
    }
  };

  return (
    <div id="contact-form-card" className="w-full bg-[#FAFAF7] border border-[#111110]/20 p-6 sm:p-10">
      {status === 'success' ? (
        <div id="contact-success-screen" className="flex flex-col items-center justify-center text-center py-14 space-y-4">
          <div className="w-14 h-14 bg-[#C4FF26] text-[#0E0E0D] flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7 stroke-[2]" />
          </div>
          <h4 className="font-display font-bold text-2xl text-[#111110]">
            {lang === 'vi' ? 'Đã Nhận Yêu Cầu!' : 'Request Dispatched!'}
          </h4>
          <p className="text-sm text-[#454540] max-w-sm leading-relaxed">
            {t.success}
          </p>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 bg-[#111110] text-[#C4FF26]">
            SLA RESPONSE &lt; 24H
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-[#5F5F58] uppercase tracking-[0.06em] mb-2">
                {t.name}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#111110]/25 text-[#111110] placeholder-[#8E8E86] focus:outline-none focus:border-[#111110] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5F5F58] uppercase tracking-[0.06em] mb-2">
                {t.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#111110]/25 text-[#111110] placeholder-[#8E8E86] focus:outline-none focus:border-[#111110] transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5F5F58] uppercase tracking-[0.06em] mb-2">
              {t.service}
            </label>
            <div className="relative">
              <select
                required
                value={service}
                onChange={e => setService(e.target.value)}
                className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#111110]/25 text-[#111110] focus:outline-none focus:border-[#111110] transition-colors appearance-none cursor-pointer"
              >
                <option value="" disabled>{t.serviceChoose}</option>
                {t.serviceOptions.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#5F5F58]" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5F5F58] uppercase tracking-[0.06em] mb-2">
              {t.message}
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder={t.messagePlaceholder}
              className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#111110]/25 text-[#111110] placeholder-[#8E8E86] focus:outline-none focus:border-[#111110] transition-colors resize-none"
            />
          </div>

          {status === 'error' && (
            <div className="px-3.5 py-2.5 border border-rose-500 bg-rose-50 text-xs font-mono text-rose-700">
              {errorText}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="btn-sweep w-full flex items-center justify-center gap-2.5 py-4 px-6 bg-[#111110] text-[#F3F3EF] hover:text-[#0E0E0D] border border-[#111110] text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{lang === 'vi' ? 'ĐANG GỬI...' : 'SENDING...'}</span>
              </>
            ) : (
              <>
                <span>{t.btnSubmit}</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          <p className="text-[11px] font-mono text-[#7A7A72] leading-normal">
            {t.disclaimer}
          </p>
        </form>
      )}
    </div>
  );
}
