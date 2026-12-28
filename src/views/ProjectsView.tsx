import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { Language, Project } from '../types';
import { LOCALIZED_DATA, PROJECTS_LIST } from '../data';
import { MaskedReveal, EDITORIAL_EASE } from '../components/MotionPrimitives';

interface ProjectsViewProps {
  lang: Language;
  onOpenQuote: () => void;
}

export default function ProjectsView({ lang, onOpenQuote }: ProjectsViewProps) {
  const p = LOCALIZED_DATA[lang].projectsPage;
  const [filter, setFilter] = useState<'all' | 'saas' | 'ecommerce' | 'logistics' | 'erp' | 'content'>('all');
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
    <div id="projects-page-container" className="bg-[#F3F3EF] text-[#111110]">

      {/* Header */}
      <section id="projects-header" className="studio-grid border-b border-[#D4D4CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFAF7] border border-[#111110]/20 text-xs font-mono text-[#111110] font-medium mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] ring-1 ring-[#111110]" />
            <span>03 / {p.badge} — {String(filteredProjects.length).padStart(2, '0')} dự án</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] tracking-[-0.025em] leading-[1.2] max-w-4xl">
            <MaskedReveal immediate>{p.title}</MaskedReveal>
            <MaskedReveal immediate delay={0.1} className="mt-2">
              <span className="inline-block bg-[#C4FF26] text-[#0E0E0D] px-2.5 py-0.5 leading-[1.15]">{p.titleAccent}</span>
            </MaskedReveal>
          </h1>
          <p className="mt-5 text-[15px] sm:text-base text-[#454540] leading-[1.7] max-w-2xl">
            {p.subtitle}
          </p>
        </div>
      </section>

      {/* Hairline Filter Bar */}
      <section id="portfolio-filters" className="border-b border-[#D4D4CC] bg-[#FAFAF7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap gap-2">
          {filtersList.map(item => (
            <button
              key={item.key}
              onClick={() => setFilter(item.key as any)}
              className={`px-4 py-2 text-[13px] font-medium border transition-colors ${
                filter === item.key
                  ? 'bg-[#111110] border-[#111110] text-[#C4FF26]'
                  : 'bg-transparent border-[#D4D4CC] text-[#5F5F58] hover:border-[#111110] hover:text-[#111110]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects-grid-gallery" className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.article
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.42, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                onClick={() => setSelectedProject(proj)}
                data-cursor="VIEW"
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] w-full bg-[#0E0E0D] overflow-hidden border border-[#111110]/15 relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#0E0E0D] text-[#C4FF26] text-[10px] font-mono font-bold uppercase tracking-[0.16em]">
                    {proj.specs}
                  </span>
                </div>

                <div className="pt-5 pb-4 border-b border-[#D4D4CC] group-hover:border-[#111110] transition-colors space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display font-bold text-2xl tracking-[-0.02em] text-[#111110]">
                      {proj.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 shrink-0 text-[#5F5F58] group-hover:text-[#111110] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="text-sm text-[#5F5F58] leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-[#5F5F58]">
                    {proj.tags.map(t => (
                      <span key={t} className="before:content-['['] after:content-[']'] before:text-[#A8A8A0] after:text-[#A8A8A0]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Dark CTA Banner */}
      <section id="projects-banner-footer" className="bg-[#0E0E0D] text-[#F3F3EF] studio-grid-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C4FF26] block">
              HAVE A BRIEF? //
            </span>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em]">
              {p.ctaTitle}
            </h3>
            <p className="text-sm sm:text-base text-[#A8A8A0] leading-relaxed">
              {p.ctaDesc}
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="px-8 py-4 bg-[#C4FF26] hover:bg-white text-[#0E0E0D] font-mono text-xs font-bold uppercase tracking-[0.16em] shrink-0 transition-colors"
          >
            {p.ctaBtn}
          </button>
        </div>
      </section>

      {/* Animated Slide-Over Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            id="project-detail-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#0E0E0D]/70 backdrop-blur-sm"
          >
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedProject(null)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl h-full bg-[#F3F3EF] border-l border-[#111110] p-7 sm:p-10 overflow-y-auto flex flex-col justify-between z-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close drawer"
                className="absolute top-6 right-6 p-2.5 border border-[#111110] bg-[#111110] text-[#C4FF26] hover:bg-[#C4FF26] hover:text-[#0E0E0D] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6 pt-2">
                <span className="inline-block font-mono text-[10px] font-bold tracking-[0.2em] text-[#0E0E0D] bg-[#C4FF26] px-2.5 py-1 uppercase">
                  {selectedProject.specs}
                </span>
                <h2 className="font-display font-extrabold text-3xl tracking-[-0.03em] text-[#111110] leading-tight pr-10">
                  {selectedProject.title}
                </h2>

                <div className="aspect-[16/10] overflow-hidden border border-[#111110]/20 bg-[#0E0E0D]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-2 border-t border-[#D4D4CC] pt-5">
                  <h4 className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#5F5F58] uppercase">
                    {lang === 'vi' ? 'PHẠM VI & MỤC TIÊU DỰ ÁN' : 'PROJECT SCOPE & OBJECTIVE'}
                  </h4>
                  <p className="text-sm text-[#111110] leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#D4D4CC] pt-5">
                  <h4 className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#5F5F58] uppercase">
                    {lang === 'vi' ? 'CÔNG NGHỆ TÍCH HỢP' : 'INTEGRATED TECH STACK'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 bg-[#FAFAF7] border border-[#D4D4CC] font-mono text-[11px] text-[#111110]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111110] hover:bg-[#111110] hover:text-[#C4FF26] font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    <span>{lang === 'vi' ? 'XEM DỰ ÁN TRỰC TIẾP' : 'VIEW LIVE PROJECT'}</span>
                  </a>
                )}
              </div>

              <div className="pt-6 border-t border-[#D4D4CC] mt-10">
                <button
                  onClick={() => { setSelectedProject(null); onOpenQuote(); }}
                  className="btn-sweep w-full py-4 bg-[#111110] text-[#F3F3EF] hover:text-[#0E0E0D] border border-[#111110] font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                >
                  {lang === 'vi' ? 'NHẬN BÁO GIÁ DỰ ÁN TƯƠNG TỰ' : 'ESTIMATE SIMILAR SYSTEM'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
