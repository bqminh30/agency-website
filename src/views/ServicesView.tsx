import React from 'react';
import { Check, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { Language } from '../types';
import { LOCALIZED_DATA } from '../data';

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
    <div id="services-page" className="space-y-0 animate-fade-in">

      {/* Hero Header */}
      <section id="services-intro" className="pt-8 sm:pt-16 pb-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono text-blue-800 uppercase tracking-widest block font-bold">
                {p.badge}
              </span>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                {p.title}{' '}
                <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                  {p.titleAccent}
                </span>
                {p.titleSuffix}
              </h1>
              <p className="text-sm sm:text-md text-slate-500 leading-relaxed">
                {p.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg">
                <img
                  src={workspaceHeroImgSpec}
                  alt="Enterprise Custom Code Workspace"
                  className="w-full object-cover aspect-[4/3] opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Service Cards Grid */}
      <section id="services-matrix-section" className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Card 01 — UI/UX */}
            <div className="lg:col-span-8 p-8 rounded-2xl border border-slate-200 bg-white relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 rounded-full blur-3xl" />
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-blue-800 font-bold tracking-widest">01 / CONCEPT ART</span>
                <span className="text-slate-400 font-mono text-xs">EST. 2026</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">01. Thiết kế UI/UX</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-xl">
                Chúng tôi tập trung vào trải nghiệm người dùng cuối, tạo ra những giao diện không chỉ đẹp mắt mà còn tối ưu hóa hành trình khách hàng, tăng tỷ lệ chuyển đổi.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  'Nghiên cứu người dùng (UX Research)',
                  'Thiết kế tương tác (Interaction Design)',
                  'Prototyping & Testing',
                  'Hệ thống thiết kế (Design Systems)',
                ].map(bullet => (
                  <div key={bullet} className="flex items-center gap-2 text-xs text-slate-700">
                    <div className="w-4 h-4 rounded-full bg-blue-50 text-blue-800 flex items-center justify-center border border-blue-200">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider text-blue-800 hover:text-blue-500 transition-colors"
              >
                <span>{lang === 'vi' ? 'KHỞI TẠO BẢN PHÁC THẢO' : 'INITIALIZE WIREFRAME'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 02 — Web Dev (accent) */}
            <div className="lg:col-span-4 p-8 rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-800 to-blue-900 relative overflow-hidden flex flex-col justify-between shadow-xl">
              <div className="absolute top-4 right-4 text-[10px] bg-white/20 text-white font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                ENTERPRISE READY
              </div>
              <div className="space-y-6">
                <span className="font-mono text-xs text-blue-200 font-bold block">02 / CORE DEVELOPMENT</span>
                <h3 className="text-2xl font-display font-bold text-white">02. Phát triển Website</h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Xây dựng hệ thống Frontend & Backend mạnh mẽ, bảo mật cao và dễ dàng mở rộng theo quy mô doanh nghiệp.
                </p>
                <div className="space-y-2">
                  {['Reacts/Next.js/HTML5', 'Node.js/Python/Golang/Java/.Net ', 'Oracle/MySQL/Postgres/MongoDB/SQL/Redis','Kafka/RabbitMQ/Webhook/Docker/AWS/On Premise'].map(t => (
                    <div key={t} className="flex items-center gap-2 text-xs text-white font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={onOpenQuote}
                className="w-full mt-8 py-3 rounded-xl text-center text-xs font-mono font-bold uppercase tracking-wider text-blue-900 bg-white hover:bg-blue-50 transition"
              >
                {lang === 'vi' ? 'Phát triển dự án ngay' : 'Launch Build Stack'}
              </button>
            </div>

            {/* Card 03 — E-commerce */}
            <div className="lg:col-span-4 p-8 rounded-2xl border border-slate-200 bg-white relative overflow-hidden flex flex-col justify-between group hover:border-blue-400 hover:shadow-md transition-all shadow-sm">
              <div className="space-y-4">
                <span className="font-mono text-xs text-blue-800/80 font-bold block">03 / TRANSACTION FLOWS</span>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">03. Thương mại điện tử</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Giải pháp bán hàng trực tuyến toàn diện, từ quản lý kho bãi tự động đến tích hợp cổng thanh toán đa dạng.
                </p>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>Custom Shopify & WooCommerce</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>Tích hợp Stripe / MoMo / VNPay</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-6 flex items-center gap-2 text-xs font-mono tracking-wider font-bold text-blue-800 hover:text-blue-500 transition-colors"
              >
                <span>{lang === 'vi' ? 'XEM GIẢI PHÁP SỐ' : 'PREVIEW SYSTEM'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 04 — Maintenance */}
            <div className="lg:col-span-5 p-8 rounded-2xl border border-slate-200 bg-white relative overflow-hidden flex flex-col justify-between group hover:border-blue-400 hover:shadow-md transition-all shadow-sm">
              <div className="space-y-4">
                <span className="font-mono text-xs text-blue-800/80 font-bold block">04 / OPERATIONS SLA</span>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">04. Bảo trì & Vận hành</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Đảm bảo website/app của bạn luôn hoạt động 24/7 với hiệu suất cao nhất và bảo mật tuyệt đối.
                </p>
                <div className="space-y-1.5 pt-2 text-xs text-slate-500">
                  <p>• Giới hạn lỗi kỹ thuật tức thì</p>
                  <p>• Sao lưu đám mây liên tục hàng ngày</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-6 py-2.5 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-center rounded-xl text-xs font-mono font-semibold text-slate-600 hover:text-blue-900 transition"
              >
                Yêu cầu bảo trì ngay
              </button>
            </div>

            {/* Card 05 — Server image */}
            <div className="lg:col-span-3 rounded-2xl border border-slate-200 overflow-hidden relative group shadow-sm">
              <img
                src={serverRoomImgSpec}
                alt="System Storage Infrastructure"
                className="w-full h-full object-cover opacity-80 min-h-[220px] transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono">
                <div className="flex items-center gap-1.5 text-blue-400">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  <span>INFRA DB.LIVE</span>
                </div>
                <span className="text-white/80">99.99%</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="services-cta" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-blue-900 p-8 sm:p-12 overflow-hidden shadow-sm">
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
                  {p.ctas.title}
                </h2>
                <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
                  {p.ctas.desc}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-blue-500 hover:bg-blue-600 transition text-center shadow-md shadow-blue-200"
                >
                  {p.ctas.btnContact}
                </button>
                <button
                  onClick={onOpenQuote}
                  className="px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-slate-700 border border-slate-300 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-400 transition text-center"
                >
                  {p.ctas.btnPricing}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
