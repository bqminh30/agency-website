import React from 'react';
import { ArrowUpRight, Cpu, Zap, Shield, Terminal } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA, PROJECTS_LIST } from '../data';
import ContactForm from '../components/ContactForm';

interface HomeViewProps {
  lang: Language;
  onNavigate: (view: string) => void;
  onOpenQuote: () => void;
}

export default function HomeView({ lang, onNavigate, onOpenQuote }: HomeViewProps) {
  const h = LOCALIZED_DATA[lang].hero;
  const a = LOCALIZED_DATA[lang].aboutCompact;
  const s = LOCALIZED_DATA[lang].servicesCompact;
  const w = LOCALIZED_DATA[lang].whyUsSection;
  const c = LOCALIZED_DATA[lang].contactPage;

  const heroImgSrc = '/assets/images/workspace_hero_1779681117807.png';
  const featuredProjects = PROJECTS_LIST.slice(0, 2);

  return (
    <div id="home-view" className="space-y-0 animate-fade-in">

      {/* 1. Hero Section */}
      <section id="hero-section" className="relative pt-8 sm:pt-16 pb-16 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-400 bg-blue-50 text-blue-900">
                <Terminal className="w-3.5 h-3.5" />
                <span className="text-[11px] font-mono tracking-widest uppercase font-semibold">
                  {h.badge}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 leading-[1.1]">
                {h.title}{' '}
                <span className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-900 bg-clip-text text-transparent">
                  {h.titleAccent}
                </span>
              </h1>

              <p className="text-md sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {h.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <button
                  onClick={onOpenQuote}
                  className="px-8 py-3.5 rounded-xl font-semibold text-white bg-blue-500 hover:bg-blue-600 transition text-center text-sm shadow-lg shadow-blue-200"
                >
                  {h.btnStart}
                </button>
                <button
                  onClick={() => onNavigate('services')}
                  className="px-8 py-3.5 rounded-xl font-medium text-slate-700 border border-slate-300 hover:text-slate-900 hover:bg-slate-50 transition text-center text-sm"
                >
                  {h.btnServices}
                </button>
              </div>
            </div>

            {/* Right image */}
            <div id="hero-graphic" className="lg:col-span-6 relative">
              <div className="relative rounded-2xl border border-slate-200 overflow-hidden shadow-xl bg-slate-50">
                <img
                  src={heroImgSrc}
                  alt="Development Desk Setup"
                  className="w-full object-cover aspect-[4/3] opacity-90 transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-4 py-3 bg-white/95 border border-slate-200 rounded-xl shadow-md backdrop-blur-sm">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[10px] text-slate-700 uppercase tracking-wider font-semibold">
                    {h.qualityCommitment}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. About Compact */}
      <section id="about-compact" className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          {/* <span className="text-xs font-mono text-blue-800 uppercase tracking-widest block font-semibold">
            LEAN POWERHOUSE
          </span> */}
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 tracking-tight">
            {a.title}
          </h2>
          <p className="text-sm sm:text-md text-slate-500 leading-relaxed">
            {a.desc}
          </p>
        </div>
      </section>

      {/* 3. Services */}
      <section id="homepage-services" className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            {/* <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
              VERTICAL EXPERTISE
            </span> */}
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
              {s.title}
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              {s.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {s.cards.map((card, i) => (
              <div
                key={card.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-md relative group overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent transition-all group-hover:bg-blue-600" />
                {card.tag && (
                  <span className="absolute top-6 right-6 font-mono text-[9px] px-2 py-0.5 rounded border border-blue-400 text-blue-900 uppercase tracking-widest bg-blue-50">
                    {card.tag}
                  </span>
                )}
                <span className="text-xs font-mono text-blue-500/80 mb-4 block">0{i + 1}</span>
                <h3 className="text-lg font-display font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">{card.desc}</p>
                <button
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 hover:text-blue-500 transition-colors"
                >
                  <span>{card.linkText || (lang === 'vi' ? 'Tìm hiểu thêm' : 'Learn more')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Us */}
      <section id="why-us-grid" className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">

            <div className="lg:col-span-12 space-y-4 mb-4 text-center lg:text-left">
              {/* <span className="text-xs font-mono text-blue-800 uppercase tracking-widest block">
                OPERATIONAL METRICS
              </span> */}
              <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
                {w.title} <span className="text-blue-800">{w.titleAccent}</span>
              </h2>
              <p className="text-sm text-slate-500 max-w-xl mx-auto lg:mx-0">
                {w.description}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {w.reasons.map((reason, idx) => (
                <div key={reason.id} className="p-5 border border-slate-200 bg-white rounded-xl space-y-3 shadow-sm">
                  <div className="p-3 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-800">
                    {idx === 0 && <Cpu className="w-5 h-5" />}
                    {idx === 1 && <Shield className="w-5 h-5" />}
                    {idx === 2 && <Zap className="w-5 h-5" />}
                  </div>
                  <h4 className="text-sm font-display font-bold text-slate-900 leading-snug">{reason.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{reason.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {w.stats.map((stat, i) => (
                <div key={i} className="p-6 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
                  <p className="text-4xl font-display font-bold text-slate-900 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section id="home-projects" className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 border-b border-slate-200 pb-6">
            <div>
              {/* <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
                SELECTED CASES
              </span> */}
              <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
                {lang === 'vi' ? 'Dự Án Tiêu Biểu' : 'Featured Client Solutions'}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="text-xs font-mono font-bold tracking-wider text-blue-800 hover:text-blue-500 flex items-center gap-1.5 transition-colors"
            >
              <span>{lang === 'vi' ? 'XEM CẢ DANH MỤC' : 'VIEW FULL PORTFOLIO'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onNavigate('projects')}
                className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-blue-400 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-slate-200 relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/100 border border-slate-500 text-[9px] font-mono text-blue-800 uppercase tracking-widest font-semibold">
                    {proj.specs}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-display font-bold text-slate-900 group-hover:text-blue-800 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 bg-slate-100 text-slate-500 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact */}
      <section id="home-contact" className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            <div className="lg:col-span-5 space-y-6 lg:pt-8">
              {/* <span className="text-xs font-mono text-blue-800 uppercase tracking-widest block">
                ENGAGEMENT SLA
              </span> */}
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight">
                {c.title} <span className="text-blue-800">{c.titleSuffix}</span>
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                {c.subtitle}
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                 
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider">{c.emailLabel}</span>
                    <span className="text-sm font-medium font-mono text-slate-900">bqminh30@gmail.com</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                 
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider">{lang === 'vi' ? 'ĐỊA CHỈ' : 'HEADQUARTERS'}</span>
                    <span className="text-sm text-slate-600 leading-tight">Số 47 Ngách 61/4 Phố Lạc Trung, Phường Vĩnh Tuy, TP Hà Nội, Việt Nam</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm lang={lang} />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
