import React from 'react';
import { Check, ArrowUpRight, ArrowRight, Activity } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA, CURRENT_YEAR } from '../data';
import { MaskedReveal, Reveal, MarqueeRibbon } from '../components/MotionPrimitives';

interface ServicesViewProps {
  lang: Language;
  onNavigate: (view: string) => void;
  onOpenQuote: () => void;
}

export default function ServicesView({ lang, onNavigate, onOpenQuote }: ServicesViewProps) {
  const p = LOCALIZED_DATA[lang].servicesPage;
  const workspaceHeroImgSpec = '/assets/images/workspace_hero_1779681117807.png';
  const serverRoomImgSpec = '/assets/images/server_room_1779681144148.png';

  return (
    <div id="services-page" className="bg-[#F3F3EF] text-[#111110]">

      {/* Intro */}
      <section id="services-intro" className="studio-grid border-b border-[#D4D4CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFAF7] border border-[#111110]/20 text-xs font-mono text-[#111110] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] ring-1 ring-[#111110]" />
                <span>02 / {p.badge}</span>
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.3rem] tracking-[-0.025em] leading-[1.2]">
                <MaskedReveal immediate>{p.title}</MaskedReveal>
                <MaskedReveal immediate delay={0.1} className="mt-2">
                  <span className="inline-block bg-[#C4FF26] text-[#0E0E0D] px-2.5 py-0.5 mr-2 leading-[1.15]">{p.titleAccent}</span>
                  {p.titleSuffix}
                </MaskedReveal>
              </h1>
              <p className="text-[15px] sm:text-base text-[#454540] leading-[1.7] max-w-2xl">
                {p.subtitle}
              </p>
              <button
                onClick={onOpenQuote}
                data-cursor="QUOTE"
                className="btn-sweep inline-flex items-center gap-3 px-6 py-3.5 bg-[#111110] text-[#F3F3EF] hover:text-[#0E0E0D] border border-[#111110] text-sm font-semibold transition-colors duration-300"
              >
                <span>{lang === 'vi' ? 'Nhận báo giá dự án' : 'Request Estimation'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#111110]/20 bg-[#0E0E0D] overflow-hidden">
                <img
                  src={workspaceHeroImgSpec}
                  alt="Enterprise Custom Code Workspace"
                  className="w-full object-cover aspect-[4/3] transition-transform duration-500 ease-out hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeRibbon
        items={['UI/UX ARCHITECTURE', 'FULLSTACK ENGINEERING', 'E-COMMERCE FLOWS', '24/7 OPERATIONS SLA', 'CLOUD & DEVOPS']}
        variant="dark"
      />

      {/* Hairline Bento Matrix */}
      <section id="services-matrix-section" className="bg-[#FAFAF7] border-b border-[#D4D4CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#D4D4CC] bg-[#D4D4CC] gap-px">

            {/* 01 — UI/UX */}
            <Reveal className="lg:col-span-8 p-8 sm:p-11 bg-[#FAFAF7] flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5F5F58]">
                  <span>01 / CONCEPT ART</span>
                  <span>EST. {CURRENT_YEAR}</span>
                </div>
                <h3 className="font-display font-bold text-3xl tracking-[-0.03em] text-[#111110]">
                  Thiết kế UI/UX
                </h3>
                <p className="text-sm sm:text-base text-[#454540] leading-relaxed max-w-2xl">
                  Chúng tôi tập trung vào trải nghiệm người dùng cuối, tạo ra những giao diện không chỉ đẹp mắt mà còn tối ưu hóa hành trình khách hàng, tăng tỷ lệ chuyển đổi.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    'Nghiên cứu người dùng (UX Research)',
                    'Thiết kế tương tác (Interaction Design)',
                    'Prototyping & Testing',
                    'Hệ thống thiết kế (Design Systems)',
                  ].map(bullet => (
                    <div key={bullet} className="flex items-center gap-2.5 text-sm text-[#111110]">
                      <span className="w-5 h-5 shrink-0 bg-[#C4FF26] text-[#0E0E0D] flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={onOpenQuote}
                className="mt-10 self-start group inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#111110]"
              >
                <span className="link-underline">
                  {lang === 'vi' ? 'KHỞI TẠO BẢN PHÁC THẢO' : 'INITIALIZE WIREFRAME'}
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Reveal>

            {/* 02 — Web Dev (Obsidian) */}
            <Reveal delay={0.08} className="lg:col-span-4 p-8 sm:p-10 bg-[#0E0E0D] text-[#F3F3EF] flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#C4FF26] font-bold tracking-[0.2em] uppercase">
                    02 / CORE DEV
                  </span>
                  <span className="px-2 py-0.5 bg-[#C4FF26] text-[#0E0E0D] font-mono text-[9px] font-bold uppercase tracking-wider">
                    ENTERPRISE
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                  Phát triển Website
                </h3>
                <p className="text-sm text-[#A8A8A0] leading-relaxed">
                  Xây dựng hệ thống Frontend & Backend mạnh mẽ, bảo mật cao và dễ dàng mở rộng theo quy mô doanh nghiệp.
                </p>
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  {[
                    'React / Next.js / HTML5',
                    'Node.js / Python / Golang / Java / .NET',
                    'Oracle / MySQL / Postgres / MongoDB / Redis',
                    'Kafka / RabbitMQ / Docker / AWS / On-Premise',
                  ].map(t => (
                    <div key={t} className="flex items-start gap-2.5 text-xs text-[#D4D4CC] font-mono">
                      <span className="w-1.5 h-1.5 bg-[#C4FF26] mt-1.5 shrink-0" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={onOpenQuote}
                className="w-full mt-8 py-3.5 bg-[#C4FF26] hover:bg-white text-[#0E0E0D] font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                {lang === 'vi' ? 'Phát triển dự án ngay' : 'Launch Build Stack'}
              </button>
            </Reveal>

            {/* 03 — E-commerce */}
            <Reveal delay={0.04} className="lg:col-span-4 p-8 sm:p-10 bg-[#FAFAF7] flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-[#5F5F58] tracking-[0.2em] uppercase block">
                  03 / TRANSACTION FLOWS
                </span>
                <h3 className="font-display font-bold text-2xl tracking-[-0.02em]">
                  Thương mại điện tử
                </h3>
                <p className="text-sm text-[#454540] leading-relaxed">
                  Giải pháp bán hàng trực tuyến toàn diện, từ quản lý kho bãi tự động đến tích hợp cổng thanh toán đa dạng.
                </p>
                <div className="space-y-2 pt-2 font-mono text-xs text-[#111110]">
                  <p>+ Custom Shopify & WooCommerce</p>
                  <p>+ Stripe / MoMo / VNPay</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-8 self-start inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#111110] link-underline"
              >
                <span>{lang === 'vi' ? 'XEM GIẢI PHÁP SỐ' : 'PREVIEW SYSTEM'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Reveal>

            {/* 04 — Maintenance */}
            <Reveal delay={0.1} className="lg:col-span-5 p-8 sm:p-10 bg-[#FAFAF7] flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-[#5F5F58] tracking-[0.2em] uppercase block">
                  04 / OPERATIONS SLA
                </span>
                <h3 className="font-display font-bold text-2xl tracking-[-0.02em]">
                  Bảo trì & Vận hành
                </h3>
                <p className="text-sm text-[#454540] leading-relaxed">
                  Đảm bảo website/app của bạn luôn hoạt động 24/7 với hiệu suất cao nhất và bảo mật tuyệt đối.
                </p>
                <div className="space-y-2 pt-2 font-mono text-xs text-[#111110]">
                  <p>+ Khắc phục lỗi kỹ thuật tức thì</p>
                  <p>+ Sao lưu đám mây liên tục hàng ngày</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-8 w-full py-3 border border-[#111110] hover:bg-[#111110] hover:text-[#C4FF26] font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                {lang === 'vi' ? 'Yêu cầu bảo trì ngay' : 'Request Maintenance'}
              </button>
            </Reveal>

            {/* 05 — Server Image */}
            <div className="lg:col-span-3 relative overflow-hidden bg-[#0E0E0D] min-h-[260px] group">
              <img
                src={serverRoomImgSpec}
                alt="System Storage Infrastructure"
                className="w-full h-full object-cover opacity-85 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0D]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em]">
                <span className="inline-flex items-center gap-1.5 text-[#C4FF26] font-bold">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  <span>INFRA.LIVE</span>
                </span>
                <span className="text-[#F3F3EF]">99.99%</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section id="services-cta" className="bg-[#0E0E0D] text-[#F3F3EF] studio-grid-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C4FF26] block">
                NEXT STEP //
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] leading-[1.15]">
                {p.ctas.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A8A8A0] max-w-2xl leading-relaxed">
                {p.ctas.desc}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={() => onNavigate('contact')}
                className="py-4 px-6 bg-[#C4FF26] hover:bg-white text-[#0E0E0D] font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors text-center"
              >
                {p.ctas.btnContact}
              </button>
              <button
                onClick={onOpenQuote}
                className="py-4 px-6 border border-white/20 hover:border-[#C4FF26] text-[#F3F3EF] hover:text-[#C4FF26] font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors text-center"
              >
                {p.ctas.btnPricing}
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
