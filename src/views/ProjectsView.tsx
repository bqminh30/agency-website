import React, { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Language, Project } from '../types';
import { LOCALIZED_DATA, PROJECTS_LIST } from '../data';

interface ProjectsViewProps {
  lang: Language;
  onOpenQuote: () => void;
}

export default function ProjectsView({ lang, onOpenQuote }: ProjectsViewProps) {
  const p = LOCALIZED_DATA[lang].projectsPage;
  const [filter, setFilter] = useState<'all' | 'saas' | 'ecommerce' | 'logistics' | 'erp' |'content'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtersList = [
    { key: 'all', label: p.filterAll },
    { key: 'content', label: 'Quản lý nội dung' },
    { key: 'ecommerce', label: 'Bán hàng' },
    { key: 'saas', label: lang === 'vi' ? 'Giáo dục' : 'Education' },
    { key: 'logistics', label: lang === 'vi' ? 'Vận chuyển' : 'Logistics' },
    { key: 'erp', label: 'ERP / HRM / LMS' },
  ];

  const filteredProjects = PROJECTS_LIST.filter(proj => {
    if (filter === 'all') return true;
    return proj.categoryKey === filter;
  });

  return (
    <div id="projects-page-container" className="space-y-16 animate-fade-in bg-white">

      {/* Header */}
      <section id="projects-header" className="pt-8 sm:pt-16 text-center max-w-3xl mx-auto space-y-4 px-4">
        <span className="text-xs font-mono text-blue-800 uppercase tracking-widest block font-bold">
          {p.badge}
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 tracking-tight">
          {p.title}{' '}
          <span className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-900 bg-clip-text text-transparent">
            {p.titleAccent}
          </span>
        </h1>
        <p className="text-sm sm:text-md text-slate-500 leading-relaxed">
          {p.subtitle}
        </p>
      </section>

      {/* Filter Tabs */}
      <section id="portfolio-filters" className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-2">
        {filtersList.map(item => (
          <button
            key={item.key}
            onClick={() => setFilter(item.key as any)}
            className={`px-5 py-2.5 rounded-full text-xs font-mono transition-all uppercase tracking-wider font-semibold border ${
              filter === item.key
                ? 'bg-blue-500 border-blue-500 text-white shadow-md shadow-blue-200'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm'
            }`}
          >
            {item.label}
          </button>
        ))}
      </section>

      {/* Projects Grid */}
      <section id="projects-grid-gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map(proj => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-blue-400 hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden border-b border-slate-200 relative">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 border border-slate-200 text-[10px] font-mono font-bold text-blue-800 uppercase tracking-widest rounded shadow-sm">
                  {proj.specs}
                </span>
                <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-blue-800 flex items-center gap-1.5 font-bold uppercase tracking-wider shadow">
                    <span>{lang === 'vi' ? 'MỞ BẢN XEM CHI TIẾT' : 'LAUNCH SPECS'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-display font-semibold text-slate-900 group-hover:text-blue-800 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tags.map(t => (
                    <span key={t} className="text-[10px] font-mono px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md border border-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section id="projects-banner-footer" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-blue-900 p-8 sm:p-12 overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />

          <div className="text-center sm:text-left space-y-3 max-w-xl z-10">
            <h3 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
              {p.ctaTitle}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              {p.ctaDesc}
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="px-8 py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white bg-blue-500 hover:bg-blue-600 shadow-md shadow-blue-200 shrink-0 z-10 transition-all active:scale-95"
          >
            {p.ctaBtn}
          </button>
        </div>
      </section>

      {/* Project Detail Drawer */}
      {selectedProject && (
        <div id="project-detail-drawer" className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm animate-fade-in-blur">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedProject(null)} />

          <div className="relative w-full max-w-xl h-full bg-white border-l border-slate-200 p-8 overflow-y-auto flex flex-col justify-between shadow-2xl z-10">

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full bg-slate-100 border border-slate-200 hover:border-slate-300 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-6 pt-6">
              <span className="text-xs font-mono font-bold tracking-widest text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 uppercase">
                {selectedProject.specs}
              </span>
              <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight leading-snug">
                {selectedProject.title}
              </h2>

              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-mono tracking-widest text-slate-400 uppercase">PROJECT SCOPE & OBJECTIVE</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono tracking-widest text-slate-400 uppercase">INTEGRATED TECH STACK</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map(t => (
                    <div key={t} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <span className="text-[10px] font-mono text-blue-800 block font-bold uppercase tracking-wider">PROJECT STATUS</span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  ✅ Fully compiled, tested, and actively operating with zero server configuration overhead.
                </p>
              </div>

              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono font-bold text-blue-800 hover:text-blue-500 transition-colors uppercase tracking-wider"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  {lang === 'vi' ? 'Xem dự án trực tiếp' : 'View Live Project'}
                </a>
              )}
            </div>

            <div className="pt-8 border-t border-slate-200 mt-12">
              <button
                onClick={() => { setSelectedProject(null); onOpenQuote(); }}
                className="w-full py-4 text-center rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white bg-blue-500 hover:bg-blue-600 transition-colors shadow-md"
              >
                {lang === 'vi' ? 'Nhận báo giá dự án tương tự' : 'ESTIMATE SIMILAR SYSTEM'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
