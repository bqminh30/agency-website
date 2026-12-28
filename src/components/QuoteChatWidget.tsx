import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

type ChatItem = { role: 'user' | 'assistant'; text: string };
type TooltipId = 'chat' | 'zalo' | 'facebook' | null;

function TooltipLabel({ text }: { text: string }) {
  return (
    <div className="absolute right-14 whitespace-nowrap bg-[#0E0E0D] text-[#C4FF26] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1.5 pointer-events-none select-none border border-[#232320]">
      {text}
    </div>
  );
}

export default function QuoteChatWidget() {
  const [chatOpen, setChatOpen] = useState(false);
  const [hovered, setHovered] = useState<TooltipId>(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([
    { role: 'assistant', text: 'Chào bạn! Mình có thể tư vấn nhanh timeline và chi phí dự án. Bạn đang muốn làm gì?' },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatOpen) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const sendMessage = async () => {
    const content = input.trim();
    if (!content || loading) return;
    setMessages(prev => [...prev, { role: 'user', text: content }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/quote-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, history: messages }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error((d as any)?.error || 'AI đang bận, vui lòng thử lại.');
      }
      const d = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: String((d as any)?.reply || 'Mình chưa có phản hồi.') }]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Có lỗi kết nối chatbot.';
      setMessages(prev => [...prev, { role: 'assistant', text: msg }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="w-[340px] max-w-[calc(100vw-2.5rem)] border border-[#111110] bg-[#F3F3EF] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#0E0E0D] text-[#F3F3EF]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C4FF26] animate-pulse" />
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  AI Quote Advisor
                </p>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                aria-label="Đóng chat"
                className="p-1 text-[#A8A8A0] hover:text-[#C4FF26] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="h-72 overflow-y-auto p-3.5 space-y-2.5 bg-[#FAFAF7]">
              {messages.map((item, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed ${
                    item.role === 'user'
                      ? 'ml-auto bg-[#0E0E0D] text-[#F3F3EF]'
                      : 'bg-[#F3F3EF] text-[#111110] border border-[#D4D4CC]'
                  }`}
                >
                  {item.text}
                </div>
              ))}
              {loading && (
                <div className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono bg-[#F3F3EF] border border-[#D4D4CC] text-[#5F5F58]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>ANALYZING...</span>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="p-2.5 border-t border-[#D4D4CC] flex items-center gap-2 bg-[#F3F3EF]">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
                placeholder="Mô tả dự án của bạn..."
                className="flex-1 px-3 py-2 bg-white border border-[#D4D4CC] text-sm text-[#111110] placeholder-[#8E8E86] focus:outline-none focus:border-[#111110]"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                aria-label="Gửi tin nhắn"
                className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#0E0E0D] text-[#C4FF26] hover:bg-[#C4FF26] hover:text-[#0E0E0D] disabled:opacity-40 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Facebook */}
      <div className="relative flex items-center">
        {hovered === 'facebook' && <TooltipLabel text="Facebook" />}
        <a
          href="https://www.facebook.com/buiquangminh30"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          onMouseEnter={() => setHovered('facebook')}
          onMouseLeave={() => setHovered(null)}
          className="w-11 h-11 flex items-center justify-center bg-[#FAFAF7] border border-[#111110]/20 hover:border-[#111110] hover:bg-white transition-colors"
        >
          <img src="/assets/images/logo/facebook.png" alt="Facebook" className="w-5 h-5 object-contain" />
        </a>
      </div>

      {/* Zalo */}
      <div className="relative flex items-center">
        {hovered === 'zalo' && <TooltipLabel text="Zalo: 0362 592 858" />}
        <a
          href="https://zalo.me/0362592858"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Zalo"
          onMouseEnter={() => setHovered('zalo')}
          onMouseLeave={() => setHovered(null)}
          className="w-11 h-11 flex items-center justify-center bg-[#FAFAF7] border border-[#111110]/20 hover:border-[#111110] hover:bg-white transition-colors"
        >
          <img src="/assets/images/logo/zalo.png" alt="Zalo" className="w-5 h-5 object-contain" />
        </a>
      </div>

      {/* Chat trigger */}
      <div className="relative flex items-center">
        {hovered === 'chat' && <TooltipLabel text="Chat báo giá" />}
        <button
          onClick={() => setChatOpen(prev => !prev)}
          aria-label="Chat báo giá"
          onMouseEnter={() => setHovered('chat')}
          onMouseLeave={() => setHovered(null)}
          className="w-11 h-11 flex items-center justify-center bg-[#0E0E0D] text-[#C4FF26] border border-[#0E0E0D] hover:bg-[#C4FF26] hover:text-[#0E0E0D] transition-colors"
        >
          {chatOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
