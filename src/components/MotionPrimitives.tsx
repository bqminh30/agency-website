import React, { useEffect, useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useInView,
  AnimatePresence,
} from 'motion/react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Calibrating system-boot preloader (GPU-only, runs once per session).
 * Fast (~1.05s) so it feels intentional without blocking the user.
 */
export function BootPreloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Fast start, slight calibration pause feel near 85%, snap to 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="qmg-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] bg-[#0E0E0D] text-[#F3F3EF] flex flex-col justify-between p-6 sm:p-10 select-none cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-mono tracking-wider text-[#8E8E86]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF26] animate-pulse" />
              <span>Quang Minh Group</span>
            </div>
            <span>Hà Nội, Việt Nam</span>
          </div>

          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-5">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-[#F3F3EF] p-2 flex items-center justify-center border border-white/15"
                >
                  <img
                    src="/assets/images/logo/qmg.png"
                    alt="Quang Minh Group Logo"
                    className="w-full h-full object-contain"
                  />
                </motion.div>
                <div>
                  <p className="text-xs text-[#8E8E86] mb-1">
                    Giải pháp công nghệ &amp; thiết kế phần mềm
                  </p>
                  <p className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[#F3F3EF] leading-tight">
                    Quang Minh Group
                  </p>
                </div>
              </div>
              <span className="font-mono font-bold text-4xl sm:text-7xl tracking-tighter text-[#C4FF26] tabular-nums leading-none">
                {String(progress).padStart(3, '0')}
                <span className="text-lg sm:text-2xl text-[#8E8E86] ml-0.5">%</span>
              </span>
            </div>

            <div className="w-full h-px bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#C4FF26] origin-left transition-transform duration-75 ease-out"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#8E8E86]">
            <span>{progress < 95 ? 'Đang tải giao diện...' : 'Sẵn sàng'}</span>
            <span>Nhấn để bỏ qua</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Top hairline scroll progress indicator (GPU scaleX transform).
 */
export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C4FF26] origin-left z-[70] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Lightweight custom cursor for fine desktop pointers.
 * Zero React re-renders per frame — uses MotionValue + spring GPU translate3d.
 */
export function StudioCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 620, damping: 42, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 620, damping: 42, mass: 0.25 });
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let lastTarget: EventTarget | null = null;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);

      if (e.target === lastTarget) return;
      lastTarget = e.target;

      const el = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button');
      if (el) {
        const custom = el.getAttribute('data-cursor');
        setLabel(prev => (prev === custom ? prev : custom || null));
        setActive(true);
      } else {
        setLabel(prev => (prev === null ? prev : null));
        setActive(false);
      }
    };

    const leave = () => {
      lastTarget = null;
      setActive(false);
      setLabel(null);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [x, y]);

  const scale = label ? 1 : active ? 0.45 : 0.16;

  return (
    <motion.div
      aria-hidden="true"
      className="studio-cursor-layer fixed top-0 left-0 z-[90] pointer-events-none will-change-transform"
      style={{ x: springX, y: springY }}
    >
      <div
        style={{ transform: `translate3d(-50%, -50%, 0) scale(${scale})` }}
        className={`w-16 h-16 flex items-center justify-center rounded-full transition-transform duration-150 ease-out will-change-transform ${
          label
            ? 'bg-[#C4FF26] text-[#0E0E0D]'
            : active
            ? 'border-2 border-[#111110] bg-[#C4FF26]/40'
            : 'bg-[#111110]'
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase">
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Editorial masked text line reveal.
 * Uses subtle padding compensation so Vietnamese diacritics never clip.
 * Set `immediate` for above-the-fold hero headings so they never wait for IntersectionObserver.
 */
export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.14em] pt-[0.04em] -mb-[0.04em] ${className}`}>
      {immediate ? (
        <motion.span
          className="block"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.62, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block"
          initial={{ y: '100%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.62, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/**
 * Scroll-triggered subtle reveal block.
 */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Pure CSS infinite marquee ribbon (zero JS animation frames).
 */
export function MarqueeRibbon({
  items,
  reverse = false,
  variant = 'dark',
}: {
  items: string[];
  reverse?: boolean;
  variant?: 'dark' | 'acid' | 'light';
}) {
  const styles =
    variant === 'acid'
      ? 'bg-[#C4FF26] text-[#0E0E0D] border-y border-[#111110]'
      : variant === 'light'
      ? 'bg-[#FAFAF7] text-[#111110] border-y border-[#D4D4CC]'
      : 'bg-[#0E0E0D] text-[#F3F3EF] border-y border-[#232320]';

  const dotColor =
    variant === 'acid' ? 'bg-[#0E0E0D]' : variant === 'light' ? 'bg-[#111110]' : 'bg-[#C4FF26]';

  const track = (
    <div className="flex items-center shrink-0">
      {items.map((item, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-6 px-6 font-mono text-xs font-medium uppercase tracking-[0.14em] whitespace-nowrap"
        >
          <span>{item}</span>
          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee-wrapper w-full overflow-hidden py-3.5 select-none ${styles}`}>
      <div className={reverse ? 'marquee-track-right' : 'marquee-track-left'}>
        {track}
        {track}
      </div>
    </div>
  );
}

/**
 * Lightweight live GMT+7 (Hanoi) monospace clock.
 */
export function LiveClock({ className = '' }: { className?: string }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Ho_Chi_Minh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('--:--:--');
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      HAN {time || '00:00:00'}
    </span>
  );
}

/**
 * Lightweight count-up number animation (zero React re-renders per frame).
 * Supports formats like "99%", "50+", "10x", "99.99%", and "24/7".
 */
export function AnimatedCounter({
  value,
  duration = 1.1,
  className = '',
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.textContent = value;
      return;
    }

    const ms = duration * 1000;
    const startTime = performance.now();
    let rafId = 0;

    // Handle slash ratio like "24/7"
    const slashMatch = value.match(/^(\d+)\/(\d+)$/);
    if (slashMatch) {
      const a = Number(slashMatch[1]);
      const b = Number(slashMatch[2]);
      const step = (now: number) => {
        const p = Math.min((now - startTime) / ms, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(a * eased)}/${Math.round(b * eased)}`;
        if (p < 1) rafId = requestAnimationFrame(step);
        else el.textContent = value;
      };
      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    }

    const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      el.textContent = value;
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const step = (now: number) => {
      const p = Math.min((now - startTime) / ms, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = target * eased;
      const formatted = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (p < 1) rafId = requestAnimationFrame(step);
      else el.textContent = value;
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
