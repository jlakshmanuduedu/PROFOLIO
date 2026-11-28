import {Bot, MessageSquare, Send, X} from 'lucide-react';
import {useEffect, useRef, useState, type FormEvent} from 'react';
import type {UITranslations} from '../i18n/translations';
import type {LanguageCode, PortfolioData} from '../types/portfolio';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

interface LakshmanuduAIChatProps {
  portfolio: PortfolioData;
  language: LanguageCode;
  t: UITranslations;
}

const STARTER_PROMPTS_EN = [
  'Tell me about KrishiGreen and MediGuard AI',
  'What are Jonnakuti’s verified skills and education?',
  'Summarize his Bengaluru SDG and Ideathon achievements',
];

const STARTER_PROMPTS_TE = [
  'KrishiGreen మరియు MediGuard AI ప్రాజెక్టుల గురించి చెప్పండి',
  'లక్ష్మణుడు యొక్క నైపుణ్యాలు మరియు విద్య వివరాలు ఏమిటి?',
  'బెంగళూరు SDG మరియు ఇతర విజయాల గురించి చెప్పండి',
];

export default function LakshmanuduAIChat({
  portfolio,
  language,
  t,
}: LakshmanuduAIChatProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: t.ai.welcome,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{id: 'welcome', role: 'assistant', text: t.ai.welcome}];
      }
      return prev;
    });
  }, [t.ai.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages.filter((m) => m.id !== 'welcome' && !m.isError), userMsg].map(
      (m) => ({
        role: m.role,
        text: m.text,
      })
    );

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: trimmed,
          language,
          history: nextHistory.slice(0, -1),
          portfolioContext: portfolio,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            role: 'assistant',
            text:
              data.error ||
              'Unable to answer right now. Please try again or reach out via the Contact form.',
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a_${Date.now()}`,
            role: 'assistant',
            text: data.reply,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          text: 'Network error contacting Lakshmanudu AI. Please try again shortly.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const starters = language === 'te' ? STARTER_PROMPTS_TE : STARTER_PROMPTS_EN;

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-blue-400/40 bg-[#0B1736]/95 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 backdrop-blur-md transition-colors hover:border-blue-400 hover:bg-[#11224D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <Bot className="h-4 w-4 text-blue-400" aria-hidden="true" />
          <span>{t.ai.buttonLabel}</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label={t.ai.title}
          className="glass-panel flex h-[500px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border-blue-500/35 bg-[#081126]/95 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-300">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-white">{t.ai.title}</h3>
                <p className="text-[11px] text-slate-400">{t.ai.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close Lakshmanudu AI"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : msg.isError
                      ? 'border border-rose-500/30 bg-rose-500/10 text-rose-200'
                      : 'border border-slate-800 bg-[#0D1833] text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-slate-800 bg-[#0D1833] px-3.5 py-2 text-xs text-slate-400">
                  Thinking...
                </div>
              </div>
            )}

            {messages.length <= 1 && !loading && (
              <div className="space-y-1.5 pt-2">
                {starters.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="block w-full rounded-lg border border-slate-800 bg-[#0A1329] px-3 py-2 text-left text-xs text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-slate-800 p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.ai.placeholder}
                maxLength={1000}
                className="flex-1 rounded-lg border border-slate-700/80 bg-[#050A18] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
