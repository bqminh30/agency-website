import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';

type ChatItem = { role: 'user' | 'assistant'; text: string };
type TooltipId = 'chat' | 'zalo' | 'facebook' | null;

/* Shared button size */
const SIZE = 'w-12 h-12';

function TooltipLabel({ text }: { text: string }) {
  return (
    <div className="absolute right-14 whitespace-nowrap bg-slate-800 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg pointer-events-none select-none">
      {text}
      <span className="absolute top-1/2 right-[-5px] -translate-y-1/2 border-4 border-transparent border-l-slate-800" />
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
    <div className="fixed bottom-6 right-5 z-[60] flex flex-col items-end gap-3">

      {/* ── Chat panel ── */}
      {chatOpen && (
        <div className="w-[320px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-blue-700 text-white">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <p className="text-sm font-semibold">Chat Báo Giá</p>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="p-1 rounded-md hover:bg-blue-800 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-3 space-y-2 bg-slate-50">
            {messages.map((item, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  item.role === 'user'
                    ? 'ml-auto bg-blue-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 shadow-sm'
                }`}
              >
                {item.text}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm bg-white border border-slate-200 text-slate-500 shadow-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang phân tích...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-200 flex items-center gap-2 bg-white">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
              placeholder="Mô tả dự án của bạn..."
              className="flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ── 3 floating buttons ── */}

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
          className={`${SIZE} flex items-center justify-center rounded-full bg-white border border-slate-200 shadow-md hover:shadow-xl hover:scale-110 transition-all duration-200`}
        >
          <img src="/assets/images/logo/facebook.png" alt="Facebook" className="w-7 h-7 object-contain" />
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
          className={`${SIZE} flex items-center justify-center rounded-full bg-white border border-slate-200 shadow-md hover:shadow-xl hover:scale-110 transition-all duration-200`}
        >
          <img src="/assets/images/logo/zalo.png" alt="Zalo" className="w-7 h-7 object-contain" />
        </a>
      </div>

      {/* Chat bot */}
      <div className="relative flex items-center">
        {hovered === 'chat' && <TooltipLabel text="Chat báo giá" />}
        <button
          onClick={() => setChatOpen(prev => !prev)}
          aria-label="Chat báo giá"
          onMouseEnter={() => setHovered('chat')}
          onMouseLeave={() => setHovered(null)}
          className={`${SIZE} flex items-center justify-center rounded-full bg-blue-700 border-2 border-blue-700 shadow-md shadow-blue-200 hover:shadow-xl hover:scale-110 hover:bg-blue-800 transition-all duration-200`}
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      </div>

    </div>
  );
}
