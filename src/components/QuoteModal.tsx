import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, ArrowLeft, Check, Mail } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA, QUOTE_PRICE_CONFIG } from '../data';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function QuoteModal({ isOpen, onClose, lang }: QuoteModalProps) {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<'app' | 'web' | 'ecommerce' | 'ai' | 'automation'>('web');
  const [complexity, setComplexity] = useState<'basic' | 'medium' | 'advanced'>('medium');
  const [timeline, setTimeline] = useState<'fast' | 'normal' | 'flex'>('normal');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const t = LOCALIZED_DATA[lang].quoteEstimator;

  const projectTypes = [
    { id: 'web', code: '01', name: lang === 'vi' ? 'Website / Landing' : 'Web / Landing' },
    { id: 'app', code: '02', name: lang === 'vi' ? 'Ứng dụng di động' : 'Mobile App' },
    { id: 'ecommerce', code: '03', name: 'E-Commerce' },
    { id: 'ai', code: '04', name: lang === 'vi' ? 'Hệ thống AI / Bot' : 'AI / Chatbot' },
    { id: 'automation', code: '05', name: lang === 'vi' ? 'Tự động hóa' : 'Automation' },
  ] as const;

  const calculateEstimate = () => {
    const basePrice = QUOTE_PRICE_CONFIG.basePriceUsd[projectType];
    const multiplier = QUOTE_PRICE_CONFIG.complexityMultiplier[complexity];
    const timelineMod = QUOTE_PRICE_CONFIG.timelineMultiplier[timeline];

    const calcValue = Math.round(basePrice * multiplier * timelineMod);
    const minRange = Math.round(calcValue * QUOTE_PRICE_CONFIG.range.min);
    const maxRange = Math.round(calcValue * QUOTE_PRICE_CONFIG.range.max);

    return {
      min: minRange.toLocaleString('en-US'),
      max: maxRange.toLocaleString('en-US'),
      vndMin: (minRange * QUOTE_PRICE_CONFIG.usdToVnd).toLocaleString('vi-VN'),
      vndMax: (maxRange * QUOTE_PRICE_CONFIG.usdToVnd).toLocaleString('vi-VN'),
    };
  };

  const handleNext = () => {
    if (step < 4) setStep(prev => prev + 1);
    else setIsCalculated(true);
  };

  const handlePrev = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactEmail) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setIsCalculated(false);
        setStep(1);
        onClose();
      }, 3000);
    }
  };

  const currentEstimate = calculateEstimate();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="quote-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E0E0D]/75 backdrop-blur-sm"
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            id="quote-modal-container"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl overflow-hidden border border-[#111110] bg-[#F3F3EF]"
          >
            {/* Progress hairline */}
            <div className="w-full h-1 bg-[#D4D4CC]">
              <div
                id="quote-progress"
                className="h-full bg-[#C4FF26] transition-all duration-300"
                style={{ width: isCalculated ? '100%' : `${(step / 4) * 100}%` }}
              />
            </div>

            <button
              id="quote-modal-close"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-10 p-2 bg-[#111110] text-[#C4FF26] hover:bg-[#C4FF26] hover:text-[#0E0E0D] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-10">
              <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#5F5F58] mb-2">
                QMG // ESTIMATOR v2.6
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-[#111110] pr-10">
                {t.title}
              </h2>
              <p className="text-sm text-[#5F5F58] mt-1 mb-7">{t.subtitle}</p>

              {!isCalculated ? (
                <div>
                  <div id="quote-step-content" className="min-h-[230px] mb-8">
                    {step === 1 && (
                      <div className="space-y-4">
                        <label className="block font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111110]">
                          {t.step1}
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 border border-[#D4D4CC] bg-[#D4D4CC] gap-px">
                          {projectTypes.map(item => {
                            const active = projectType === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => setProjectType(item.id)}
                                className={`p-5 text-left transition-colors ${
                                  active
                                    ? 'bg-[#0E0E0D] text-[#F3F3EF]'
                                    : 'bg-[#FAFAF7] text-[#111110] hover:bg-white'
                                }`}
                              >
                                <span className={`font-mono text-[10px] block mb-3 ${active ? 'text-[#C4FF26]' : 'text-[#5F5F58]'}`}>
                                  {item.code}
                                </span>
                                <span className="text-sm font-semibold block leading-tight">{item.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-3">
                        <label className="block font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111110] mb-3">
                          {t.step2}
                        </label>
                        <div className="border border-[#D4D4CC] divide-y divide-[#D4D4CC]">
                          {[
                            { id: 'basic', label: t.complexity.basic },
                            { id: 'medium', label: t.complexity.medium },
                            { id: 'advanced', label: t.complexity.advanced },
                          ].map(item => {
                            const active = complexity === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => setComplexity(item.id as 'basic' | 'medium' | 'advanced')}
                                className={`w-full p-4 text-left flex items-center justify-between gap-4 transition-colors ${
                                  active ? 'bg-[#0E0E0D] text-[#F3F3EF]' : 'bg-[#FAFAF7] text-[#111110] hover:bg-white'
                                }`}
                              >
                                <span className="text-sm font-medium">{item.label}</span>
                                <span className={`w-5 h-5 shrink-0 flex items-center justify-center border ${
                                  active ? 'border-[#C4FF26] bg-[#C4FF26] text-[#0E0E0D]' : 'border-[#D4D4CC]'
                                }`}>
                                  {active && <Check className="w-3 h-3 stroke-[3]" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-3">
                        <label className="block font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111110] mb-3">
                          {t.step3}
                        </label>
                        <div className="border border-[#D4D4CC] divide-y divide-[#D4D4CC]">
                          {[
                            { id: 'fast', label: t.timeline.fast },
                            { id: 'normal', label: t.timeline.normal },
                            { id: 'flex', label: t.timeline.flex },
                          ].map(item => {
                            const active = timeline === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => setTimeline(item.id as 'fast' | 'normal' | 'flex')}
                                className={`w-full p-4 text-left flex items-center justify-between gap-4 transition-colors ${
                                  active ? 'bg-[#0E0E0D] text-[#F3F3EF]' : 'bg-[#FAFAF7] text-[#111110] hover:bg-white'
                                }`}
                              >
                                <span className="text-sm font-medium">{item.label}</span>
                                <span className={`w-5 h-5 shrink-0 flex items-center justify-center border ${
                                  active ? 'border-[#C4FF26] bg-[#C4FF26] text-[#0E0E0D]' : 'border-[#D4D4CC]'
                                }`}>
                                  {active && <Check className="w-3 h-3 stroke-[3]" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-5">
                        <label className="block font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111110]">
                          {t.step4}
                        </label>
                        <div>
                          <label className="block font-mono text-[10px] font-semibold text-[#5F5F58] uppercase tracking-[0.18em] mb-1.5">
                            {lang === 'vi' ? 'HỌ VÀ TÊN' : 'FULL NAME'}
                          </label>
                          <input
                            type="text"
                            value={contactName}
                            onChange={e => setContactName(e.target.value)}
                            placeholder={lang === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                            className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#111110]/30 text-[#111110] placeholder-[#8E8E86] focus:outline-none focus:border-[#111110]"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] font-semibold text-[#5F5F58] uppercase tracking-[0.18em] mb-1.5">
                            {lang === 'vi' ? 'EMAIL LIÊN HỆ *' : 'CONTACT EMAIL *'}
                          </label>
                          <input
                            type="email"
                            required
                            value={contactEmail}
                            onChange={e => setContactEmail(e.target.value)}
                            placeholder="your-email@example.com"
                            className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#111110]/30 text-[#111110] placeholder-[#8E8E86] focus:outline-none focus:border-[#111110] font-mono"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-[#D4D4CC]">
                    <button
                      onClick={handlePrev}
                      disabled={step === 1}
                      className={`inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] ${
                        step === 1 ? 'text-[#B5B5AD] cursor-not-allowed' : 'text-[#5F5F58] hover:text-[#111110]'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{t.prev}</span>
                    </button>

                    <button
                      onClick={handleNext}
                      disabled={step === 4 && !contactEmail}
                      className="btn-sweep inline-flex items-center gap-2 px-6 py-3 bg-[#111110] text-[#F3F3EF] hover:text-[#0E0E0D] border border-[#111110] font-mono text-xs font-bold uppercase tracking-[0.16em] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <span>{step === 4 ? t.submit : t.next}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div id="quote-result-screen" className="text-center py-4 space-y-6">
                  {!submitted ? (
                    <>
                      <div className="space-y-1.5">
                        <h3 className="font-display font-bold text-2xl text-[#111110]">{t.resultTitle}</h3>
                        <p className="text-sm text-[#5F5F58] max-w-md mx-auto">{t.resultDesc}</p>
                      </div>
                      <div className="py-8 px-6 bg-[#0E0E0D] text-[#F3F3EF] max-w-lg mx-auto">
                        <p className="font-mono text-[10px] text-[#C4FF26] mb-2 uppercase tracking-[0.22em]">
                          ESTIMATED INVESTMENT
                        </p>
                        <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mb-1.5">
                          {lang === 'vi'
                            ? `${currentEstimate.vndMin} - ${currentEstimate.vndMax} VND`
                            : `$${currentEstimate.min} - $${currentEstimate.max}`}
                        </p>
                        <p className="font-mono text-xs text-[#A8A8A0]">
                          {lang === 'vi'
                            ? `(~ $${currentEstimate.min} - $${currentEstimate.max} USD)`
                            : `(~ ${currentEstimate.vndMin} - ${currentEstimate.vndMax} VND)`}
                        </p>
                      </div>
                      <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
                        <button
                          type="submit"
                          className="w-full py-4 px-6 bg-[#C4FF26] hover:bg-[#111110] hover:text-[#C4FF26] text-[#0E0E0D] font-mono text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          <span>{t.resultCall}</span>
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="space-y-4 py-8">
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-[#C4FF26] text-[#0E0E0D]">
                        <Check className="w-7 h-7 stroke-[2.5]" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-[#111110]">
                        {lang === 'vi' ? 'Đã Gửi Thành Công!' : 'Dispatched Successfully!'}
                      </h3>
                      <p className="text-sm text-[#5F5F58] max-w-sm mx-auto">
                        {lang === 'vi'
                          ? 'Chúng tôi đã nhận được cấu hình của bạn và sẽ gửi báo giá PDF qua email sớm nhất!'
                          : 'We have registered your project layout and will deliver a formalized PDF estimation shortly.'}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
