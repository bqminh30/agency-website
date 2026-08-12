import React, { useState } from 'react';

export default function SocialWidgets() {
  const [zaloTooltip, setZaloTooltip] = useState(false);
  const [fbTooltip, setFbTooltip] = useState(false);

  return (
    <div className="fixed bottom-[6.5rem] right-6 z-[60] flex flex-col items-center gap-3">

      {/* Facebook */}
      <div className="relative flex items-center">
        {fbTooltip && (
          <div className="absolute right-16 whitespace-nowrap bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg pointer-events-none">
            Facebook
            <span className="absolute top-1/2 right-[-6px] -translate-y-1/2 border-4 border-transparent border-l-slate-900" />
          </div>
        )}
        <a
          href="https://www.facebook.com/buiquangminh30"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          onMouseEnter={() => setFbTooltip(true)}
          onMouseLeave={() => setFbTooltip(false)}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-lg border border-slate-200 hover:shadow-xl hover:scale-110 transition-all duration-200"
        >
          <img
            src="/assets/images/logo/facebook.png"
            alt="Facebook"
            className="w-8 h-8 object-contain"
          />
        </a>
      </div>

      {/* Zalo */}
      <div className="relative flex items-center">
        {zaloTooltip && (
          <div className="absolute right-16 whitespace-nowrap bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg pointer-events-none">
            Zalo: 0362 592 858
            <span className="absolute top-1/2 right-[-6px] -translate-y-1/2 border-4 border-transparent border-l-slate-900" />
          </div>
        )}
        <a
          href="https://zalo.me/0362592858"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Zalo"
          onMouseEnter={() => setZaloTooltip(true)}
          onMouseLeave={() => setZaloTooltip(false)}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-lg border border-slate-200 hover:shadow-xl hover:scale-110 transition-all duration-200"
        >
          <img
            src="/assets/images/logo/zalo.png"
            alt="Zalo"
            className="w-8 h-8 object-contain"
          />
        </a>
      </div>

    </div>
  );
}
