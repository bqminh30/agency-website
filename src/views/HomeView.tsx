import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA, PROJECTS_LIST, CURRENT_YEAR } from '../data';
import ContactForm from '../components/ContactForm';
import {
  MaskedReveal,
  Reveal,
  MarqueeRibbon,
  AnimatedCounter,
  EDITORIAL_EASE,
} from '../components/MotionPrimitives';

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

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], [0, 28]);

  const capabilityItems =
    lang === 'vi'
      ? ['WEB ARCHITECTURE', 'MOBILE APPLICATIONS', 'AI AUTOMATION', 'DATA ENGINEERING', 'TECHNICAL SEO', 'UI/UX SYSTEMS']
      : ['WEB ARCHITECTURE', 'MOBILE APPS', 'AI AGENTS', 'DATA PIPELINES', 'TECHNICAL SEO', 'UI/UX SYSTEMS'];

  const stackItems = [
    'NEXT.JS',
    'REACT 19',
    'TYPESCRIPT',
    'NODE.JS',
    'NESTJS',
    'PYTHON',
    'POSTGRESQL',
    'REDIS',
    'KAFKA',
    'DOCKER',
    'AWS',
  ];

  return (
    <div id="home-view" className="bg-[#F3F3EF] text-[#111110]">

      {/* 1. HERO — Tight Above-the-Fold 12-Column Editorial Split */}
      <section ref={heroRef} id="hero-section" className="relative overflow-hidden studio-grid border-b border-[#D4D4CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column — Eyebrow, Headline, Copy, CTAs */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFAF7] border border-[#111110]/20 text-xs font-mono text-[#111110] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] ring-1 ring-[#111110]" />
                <span>01 / {h.badge}</span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.025em] text-[#111110] leading-[1.2] text-4xl sm:text-5xl lg:text-[3.4rem]">
                <MaskedReveal immediate delay={0.04}>
                  {h.title}
                </MaskedReveal>
                <MaskedReveal immediate delay={0.12} className="mt-2">
                  <span className="inline-block bg-[#C4FF26] text-[#0E0E0D] px-2.5 py-0.5 leading-[1.15]">
                    {h.titleAccent}
                  </span>
                </MaskedReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EDITORIAL_EASE }}
                className="text-[15px] sm:text-base text-[#454540] leading-[1.7] max-w-xl"
              >
                {h.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <button
                  onClick={onOpenQuote}
                  data-cursor="START"
                  className="btn-sweep inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#111110] text-[#F3F3EF] hover:text-[#0E0E0D] border border-[#111110] text-sm font-semibold transition-colors duration-300"
                >
                  <span>{h.btnStart}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FAFAF7] text-[#111110] border border-[#111110]/25 hover:border-[#111110] text-sm font-semibold transition-colors"
                >
                  <span>{h.btnServices}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>

              {/* Compact Bottom Metadata Strip */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 border-t border-[#D4D4CC] text-xs font-mono text-[#5F5F58]">
                <span>21.0285° N, 105.8542° E</span>
                <span>HANOI, VN</span>
                <span>EST. {CURRENT_YEAR}</span>
              </div>
            </div>

            {/* Right Column — Parallax Architectural Visual */}
            <div id="hero-graphic" className="lg:col-span-5">
              <div className="border border-[#111110]/20 bg-[#0E0E0D] relative overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <motion.img
                    src={heroImgSrc}
                    alt="Quang Minh Group Engineering Workspace"
                    style={{ y: heroImgY }}
                    className="w-full h-full object-cover opacity-95 will-change-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0D]/75 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 text-xs font-mono text-[#F3F3EF]">
                    <span className="inline-flex items-center gap-2 bg-[#0E0E0D]/90 border border-white/15 px-2.5 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] animate-pulse" />
                      <span>{h.qualityCommitment}</span>
                    </span>
                    <span className="hidden sm:inline bg-[#0E0E0D]/90 border border-white/15 px-2.5 py-1 text-[#C4FF26]">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Acid Marquee Band */}
      <MarqueeRibbon items={capabilityItems} variant="acid" />

      {/* 2. Manifesto / About Compact */}
      <section id="about-compact" className="border-b border-[#D4D4CC] bg-[#FAFAF7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-3 flex items-baseline lg:block gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#5F5F58] block">
                02 / {lang === 'vi' ? 'Triết lý' : 'Manifesto'}
              </span>
              <span className="font-display font-bold text-4xl sm:text-5xl tracking-tighter text-[#111110]/15 select-none block mt-1">
                00
              </span>
            </div>
            <Reveal className="lg:col-span-9 space-y-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#111110] leading-[1.2]">
                {a.title}
              </h2>
              <p className="text-[15px] sm:text-base text-[#454540] leading-[1.7] max-w-3xl">
                {a.desc}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services — Interactive Full-Width Index Rows */}
      <section id="homepage-services" className="border-b border-[#D4D4CC] bg-[#F3F3EF]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#111110]">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#5F5F58] block">
                03 / {lang === 'vi' ? 'Năng lực' : 'Capabilities'}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[#111110]">
                {s.title}
              </h2>
            </div>
            <p className="text-sm text-[#5F5F58] max-w-sm">
              {s.subtitle}
            </p>
          </div>

          <div className="divide-y divide-[#D4D4CC]">
            {s.cards.map((card, i) => (
              <button
                key={card.id}
                onClick={() => onNavigate('services')}
                data-cursor="MORE"
                className="group w-full text-left py-6 sm:py-7 px-2 sm:px-4 grid grid-cols-12 gap-3 sm:gap-4 items-center transition-colors duration-300 hover:bg-[#0E0E0D] hover:text-[#F3F3EF]"
              >
                <span className="col-span-2 sm:col-span-1 font-mono text-xs font-semibold text-[#5F5F58] group-hover:text-[#C4FF26] transition-colors">
                  0{i + 1}
                </span>

                <div className="col-span-8 sm:col-span-4 transition-transform duration-300 group-hover:translate-x-2">
                  <h3 className="font-display font-semibold text-lg sm:text-xl tracking-[-0.015em]">
                    {card.title}
                  </h3>
                  {card.tag && (
                    <span className="inline-block mt-1 font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 bg-[#C4FF26] text-[#0E0E0D] font-bold">
                      {card.tag}
                    </span>
                  )}
                </div>

                <p className="col-span-12 sm:col-span-6 order-3 sm:order-none text-sm text-[#5F5F58] group-hover:text-[#B8B8B0] leading-relaxed transition-colors">
                  {card.desc}
                </p>

                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <span className="w-9 h-9 flex items-center justify-center border border-[#D4D4CC] group-hover:border-[#C4FF26] group-hover:bg-[#C4FF26] group-hover:text-[#0E0E0D] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Us + Metrics Hairline Grid */}
      <section id="why-us-grid" className="border-b border-[#D4D4CC] bg-[#FAFAF7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#5F5F58] block">
                04 / {lang === 'vi' ? 'Vì sao chọn chúng tôi' : 'Operational Edge'}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[#111110]">
                {w.title}{' '}
                <span className="underline decoration-[#C4FF26] decoration-[6px] underline-offset-4">
                  {w.titleAccent}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#5F5F58] leading-relaxed max-w-md pt-1">
                {w.description}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 border border-[#D4D4CC] divide-y sm:divide-y-0 sm:divide-x divide-[#D4D4CC] bg-[#F3F3EF]">
              {w.reasons.map((reason, idx) => (
                <Reveal key={reason.id} delay={idx * 0.06} className="p-6 space-y-2.5">
                  <span className="font-mono text-[10px] text-[#5F5F58] uppercase tracking-[0.2em] block">
                    0{idx + 1} //
                  </span>
                  <h4 className="font-display font-bold text-lg text-[#111110]">{reason.title}</h4>
                  <p className="text-xs text-[#5F5F58] leading-relaxed">{reason.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#D4D4CC] divide-x divide-y lg:divide-y-0 divide-[#D4D4CC]">
            {w.stats.map((stat, i) => (
              <div
                key={i}
                className="group p-6 sm:p-8 bg-[#FAFAF7] hover:bg-[#0E0E0D] hover:text-[#F3F3EF] transition-colors duration-300"
              >
                <p className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] group-hover:text-[#C4FF26] transition-colors">
                  <AnimatedCounter value={stat.value} duration={1.3 + i * 0.12} />
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#5F5F58] group-hover:text-[#B8B8B0] transition-colors">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section id="home-projects" className="bg-[#F3F3EF] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#111110]">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#5F5F58] block">
                05 / {lang === 'vi' ? 'Chọn lọc' : 'Selected Works'}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[#111110]">
                {lang === 'vi' ? 'Dự Án Tiêu Biểu' : 'Featured Works'}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#111110]"
            >
              <span className="link-underline">
                {lang === 'vi' ? 'Xem toàn bộ dự án' : 'View all projects'}
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {featuredProjects.map((proj, idx) => (
              <Reveal key={proj.id} delay={idx * 0.08}>
                <article
                  onClick={() => onNavigate('projects')}
                  data-cursor="VIEW"
                  className="group cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border border-[#111110]/15 bg-[#0E0E0D] relative">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#0E0E0D] text-[#C4FF26] font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                      {proj.specs}
                    </span>
                  </div>

                  <div className="pt-4 pb-4 border-b border-[#D4D4CC] group-hover:border-[#111110] transition-colors space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#111110]">
                        {proj.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 shrink-0 text-[#5F5F58] group-hover:text-[#111110] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-sm text-[#5F5F58] leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-[#5F5F58]">
                      {proj.tags.map(tag => (
                        <span key={tag} className="before:content-['['] after:content-[']'] before:text-[#A8A8A0] after:text-[#A8A8A0]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Tech Stack Marquee */}
      <MarqueeRibbon items={stackItems} reverse variant="dark" />

      {/* 6. Contact — Editorial Split */}
      <section id="home-contact" className="bg-[#FAFAF7] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#5F5F58] block">
                  06 / {lang === 'vi' ? 'Khởi tạo dự án' : 'Initiate Contact'}
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[#111110] leading-[1.16]">
                  {c.title}{' '}
                  <span className="bg-[#C4FF26] px-2 -mx-1">{c.titleSuffix}</span>
                </h2>
                <p className="text-sm sm:text-base text-[#5F5F58] leading-relaxed max-w-md">
                  {c.subtitle}
                </p>
              </div>

              <div className="divide-y divide-[#D4D4CC] border-y border-[#D4D4CC]">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5F58]">{c.emailLabel}</span>
                  <a href="mailto:bqminh30@gmail.com" className="font-mono text-xs font-semibold text-[#111110] link-underline">
                    bqminh30@gmail.com
                  </a>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5F58]">{c.phoneLabel}</span>
                  <a href="tel:+84362592858" className="font-mono text-xs font-semibold text-[#111110] link-underline">
                    +84 (362) 592 858
                  </a>
                </div>
                <div className="py-3.5 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5F58] block">
                    {lang === 'vi' ? 'ĐỊA CHỈ' : 'HEADQUARTERS'}
                  </span>
                  <p className="text-xs text-[#454540] leading-relaxed">
                    Số 47 Ngách 61/4 Phố Lạc Trung, Phường Vĩnh Tuy, TP Hà Nội, Việt Nam
                  </p>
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
