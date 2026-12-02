'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  X,
  Search,
  ArrowLeft,
  Send,
  ChevronRight,
  ChevronDown,
  Headset,
  Mail,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import NurseFordMark from '@/components/common/brand/NurseFordMark';
import { ALL_FAQS, FAQ_CATEGORIES, type FaqCategory } from '@/lib/data/faqs';
import { submitSupportIssue } from '@/lib/services/auth/supportService';
import { useCurrentSystemUser } from '@/lib/hooks/users/account/current/useCurrentSystemUser';

declare global {
  interface Window {
    Tawk_API?: {
      hideWidget?: () => void;
      showWidget?: () => void;
      toggle?: () => void;
      maximize?: () => void;
      minimize?: () => void;
      onLoad?: () => void;
      onChatMaximized?: () => void;
      onChatMinimized?: () => void;
      [key: string]: unknown;
    };
    Tawk_LoadStart?: Date;
  }
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  ctaHref?: string;
  ctaLabel?: string;
  showLiveActions?: boolean;
  originalQuestion?: string;
}

const FAQ_BADGES: Record<string, { letter: string; label: string; bg: string }> = {
  'General Information': {
    letter: 'G',
    label: 'General Information & Guarantee',
    bg: 'bg-[#7c3aed]',
  },
  'Q-Bank, NGN & CAT Features': {
    letter: 'N',
    label: 'NCLEX FAQ',
    bg: 'bg-[#2bb5ea]',
  },
  'Plans & Access': {
    letter: 'P',
    label: 'Plans & Pricing FAQ',
    bg: 'bg-[#4f46e5]',
  },
  'Technical & Support': {
    letter: 'T',
    label: 'Technical & Support FAQ',
    bg: 'bg-[#db2777]',
  },
};

const QUICK_REPLIES: Array<{
  label: string;
  reply: string;
  ctaHref?: string;
  ctaLabel?: string;
}> = [
  {
    label: 'Try 4 Free Sample Qs',
    reply:
      'You can practice 4 fresh NCLEX-RN® and NCLEX-PN® sample questions every day with step-by-step clinical rationales.',
    ctaHref: '/pages/sample-questions',
    ctaLabel: 'Open Daily Sample Qs',
  },
  {
    label: 'NCLEX-RN vs NCLEX-PN',
    reply:
      'NCLEX-RN® features 3,100+ RN NGN & CAT questions, while NCLEX-PN® provides 1,100+ focused Practical Nurse scope, pharmacology, and safety questions.',
    ctaHref: '/nclex',
    ctaLabel: 'Compare Both Tracks',
  },
  {
    label: 'SurePASS Pass Rate',
    reply:
      'Students who earn 4 consecutive High or Very High Readiness Assessment scores pass the NCLEX® at a 98.98% rate.',
    ctaHref: '/pages/subscription/package',
    ctaLabel: 'View SurePASS Plans',
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'bot',
    text: 'Hello there! Need help with NCLEX-RN®, NCLEX-PN®, CAT simulators, or plans? Ask below or connect with live support anytime.',
  },
];

export default function Tawkto() {
  const { user } = useCurrentSystemUser();
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<'home' | 'chat' | 'faq'>('home');
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showFaqSearch, setShowFaqSearch] = useState(false);
  const [faqQuery, setFaqQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [tawkReady, setTawkReady] = useState(false);

  // Inline Support Desk ticket composer for unmatched chat inquiries
  const [ticketOpen, setTicketOpen] = useState(false);
  const [ticketName, setTicketName] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitting, setTicketSubmitting] = useState(false);
  const [ticketError, setTicketError] = useState('');

  useEffect(() => {
    if (user?.email && !ticketEmail) {
      setTicketEmail(user.email);
    }
  }, [user?.email, ticketEmail]);

  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onLoad = function () {
      setTawkReady(true);
      try {
        window.Tawk_API?.hideWidget?.();
      } catch {}
    };

    const hideTimer = setInterval(() => {
      try {
        if (window.Tawk_API?.hideWidget) {
          setTawkReady(true);
          window.Tawk_API.hideWidget();
        }
      } catch {}
    }, 500);

    const stopTimer = setTimeout(() => {
      clearInterval(hideTimer);
    }, 6000);

    window.Tawk_API.onChatMinimized = function () {
      try {
        window.Tawk_API?.hideWidget?.();
      } catch {}
    };

    if (!document.getElementById('tawkto-script')) {
      const s1 = document.createElement('script');
      s1.id = 'tawkto-script';
      s1.async = true;
      s1.src = 'https://embed.tawk.to/68da4de8438b6919521c9f99/default';
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin', '*');
      document.body.appendChild(s1);
    }

    return () => {
      clearInterval(hideTimer);
      clearTimeout(stopTimer);
    };
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_FAQS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [faqQuery]);

  const handleOpenCategory = (cat: FaqCategory) => {
    setSelectedCategory(cat);
    setOpenFaqIndex(0);
    setView('faq');
  };

  const handleLaunchLiveTawk = () => {
    try {
      window.Tawk_API?.showWidget?.();
      window.Tawk_API?.maximize?.();
      setIsOpen(false);
    } catch {}
  };

  const handleQuickReply = (item: (typeof QUICK_REPLIES)[number]) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: item.label },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: item.reply,
        ctaHref: item.ctaHref,
        ctaLabel: item.ctaLabel,
      },
    ]);
  };

  const handleOpenSupportTicket = (prefillQuestion?: string) => {
    setTicketError('');
    if (prefillQuestion) {
      setTicketMessage(prefillQuestion);
    }
    setTicketOpen(true);
  };

  const handleSubmitSupportTicket = async (e: FormEvent) => {
    e.preventDefault();
    if (ticketSubmitting) return;
    setTicketError('');

    const cleanEmail = ticketEmail.trim();
    const cleanMessage = ticketMessage.trim();
    if (!cleanEmail) {
      setTicketError('Please enter your email so support can reply.');
      return;
    }
    if (cleanMessage.length < 10) {
      setTicketError('Please enter at least 10 characters in your message.');
      return;
    }

    setTicketSubmitting(true);
    try {
      const response = await submitSupportIssue({
        userGuidId: user?.guidId,
        userName: ticketName.trim() || undefined,
        email: cleanEmail,
        phone: user?.phoneNumber || '',
        category: 'general-chat-inquiry',
        title: 'Chat Widget Support Inquiry',
        message: cleanMessage,
      });

      if (response.error) {
        setTicketError(response.error);
        return;
      }

      setTicketOpen(false);
      setTicketMessage('');
      setMessages((prev) => [
        ...prev,
        {
          id: `b-ticket-${Date.now()}`,
          sender: 'bot',
          text: `Sent to Support Desk! Our nursing advisors will reply to ${cleanEmail} within 24 hours.`,
        },
      ]);
    } catch (err: unknown) {
      setTicketError(
        err instanceof Error
          ? err.message
          : 'Unable to send support ticket right now. Please try again.'
      );
    } finally {
      setTicketSubmitting(false);
    }
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatInput('');

    const lower = text.toLowerCase();
    const matchedFaq = ALL_FAQS.find(
      (f) =>
        f.question.toLowerCase().includes(lower) ||
        lower.split(/\s+/).some((w) => w.length > 3 && f.question.toLowerCase().includes(w))
    );

    const botReply: ChatMessage = matchedFaq
      ? {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          text: matchedFaq.answer,
        }
      : {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          text: "I didn't find an exact FAQ match for that question. You can send it directly to our Support Desk right here or chat with a live Tawk.to agent.",
          showLiveActions: true,
          originalQuestion: text,
        };

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text },
      botReply,
    ]);
  };

  return (
    <>
      {/* ── Archer-Style Floating Chat & FAQ Widget Popover ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="NurseFord Support and FAQs"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[335px] sm:w-[375px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#f3f1fa] dark:bg-[#1a083b] border border-purple-200/80 dark:border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[min(560px,calc(100vh-8rem))]"
        >
          {view === 'home' && (
            <div className="overflow-y-auto">
              {/* Branded Deep Purple Header Banner */}
              <div className="bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#3b0764] px-5 pt-5 pb-14 text-white">
                <div className="flex items-center gap-2.5">
                  <NurseFordMark className="w-8 h-8 shrink-0" />
                  <div className="leading-none">
                    <div className="text-base font-extrabold tracking-tight">
                      Nurse<span className="text-[#c084fc]">Ford</span>
                    </div>
                    <div className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-purple-200/85 mt-0.5">
                      INTERACT, LEARN, AND EXCEL!
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Card 1: Chat with us */}
              <div className="mx-3.5 -mt-9 rounded-xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 shadow-md overflow-hidden">
                <div className="px-4 pt-3 pb-1.5 text-sm font-bold text-[#2e1065] dark:text-white">
                  Chat with us
                </div>
                <button
                  type="button"
                  onClick={() => setView('chat')}
                  className="w-full px-4 pb-3.5 pt-1.5 flex items-center gap-3 text-left hover:bg-[#faf8ff] dark:hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#e05d44] text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                    G
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">
                      General Questions
                    </div>
                    <div className="text-xs text-slate-500 dark:text-purple-200/80 truncate">
                      Hello there! Need help with NCLEX prep?
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Floating Card 2: FAQs with Live Search & Category Badges */}
              <div className="mx-3.5 my-3 rounded-xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 shadow-md overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-purple-50 dark:border-white/10">
                  <span className="text-sm font-bold text-[#2e1065] dark:text-white">
                    FAQs
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowFaqSearch((prev) => !prev);
                      setFaqQuery('');
                    }}
                    aria-label="Search FAQs"
                    className="w-7 h-7 rounded-full hover:bg-[#f6f3ff] dark:hover:bg-white/10 text-slate-500 dark:text-purple-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {showFaqSearch ? <X className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {showFaqSearch && (
                  <div className="px-3.5 py-2.5 bg-[#faf8ff] dark:bg-white/5 border-b border-purple-100 dark:border-white/10">
                    <input
                      type="text"
                      value={faqQuery}
                      onChange={(e) => setFaqQuery(e.target.value)}
                      placeholder="Search NCLEX, CAT, SurePASS..."
                      autoFocus
                      className="w-full rounded-lg border border-purple-200 dark:border-white/15 bg-white dark:bg-[#1a083b] px-3 py-1.5 text-xs text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                    />
                  </div>
                )}

                {faqQuery.trim() ? (
                  <div className="divide-y divide-purple-50 dark:divide-white/10 max-h-56 overflow-y-auto">
                    {filteredFaqs.length > 0 ? (
                      filteredFaqs.map((item) => (
                        <div key={item.question} className="px-4 py-3 text-left">
                          <div className="text-xs font-bold text-[#2e1065] dark:text-white mb-1">
                            {item.question}
                          </div>
                          <p className="text-[11.5px] text-slate-600 dark:text-purple-100/80 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-center text-xs text-slate-500 dark:text-purple-200">
                        No FAQ matches &ldquo;{faqQuery.trim()}&rdquo;.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="divide-y divide-purple-50 dark:divide-white/10">
                    {FAQ_CATEGORIES.map((cat) => {
                      const badge = FAQ_BADGES[cat.category] ?? {
                        letter: cat.category.charAt(0).toUpperCase(),
                        label: cat.category,
                        bg: 'bg-[#7c3aed]',
                      };
                      return (
                        <button
                          key={cat.category}
                          type="button"
                          onClick={() => handleOpenCategory(cat)}
                          className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-[#faf8ff] dark:hover:bg-white/5 transition-colors cursor-pointer group"
                        >
                          <span
                            className={`w-8 h-8 rounded-lg ${badge.bg} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                          >
                            {badge.letter}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-[#2e1065] dark:text-white flex-1 truncate group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">
                            {badge.label}
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-300 dark:text-purple-300/60 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Interactive Chat View ── */}
          {view === 'chat' && (
            <div className="flex flex-col h-[460px]">
              <div className="bg-gradient-to-r from-[#2e1065] to-[#4c1d95] px-4 py-3 text-white flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      setTicketOpen(false);
                      setView('home');
                    }}
                    aria-label="Back to help home"
                    className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold truncate">
                      {ticketOpen ? 'Send Support Ticket' : 'General Questions'}
                    </div>
                    <div className="text-[10px] text-purple-200 truncate">
                      NurseFord Student Support
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {!ticketOpen && (
                    <button
                      type="button"
                      onClick={() => handleOpenSupportTicket()}
                      title="Send Support Ticket"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10.5px] font-bold text-white transition-colors cursor-pointer"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Ticket</span>
                    </button>
                  )}
                  {tawkReady && (
                    <button
                      type="button"
                      onClick={handleLaunchLiveTawk}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2bb5ea] hover:bg-[#1ea4d8] text-[10.5px] font-bold text-white transition-colors cursor-pointer"
                    >
                      <Headset className="w-3 h-3" />
                      <span>Live Agent</span>
                    </button>
                  )}
                </div>
              </div>

              {ticketOpen ? (
                <form
                  onSubmit={handleSubmitSupportTicket}
                  className="flex-1 overflow-y-auto p-3.5 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-medium text-slate-600 dark:text-purple-200/85">
                        Send directly to our Support Desk — advisors reply within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => setTicketOpen(false)}
                        className="text-[11px] font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline shrink-0 ml-2 cursor-pointer"
                      >
                        Back to chat
                      </button>
                    </div>

                    <input
                      type="text"
                      value={ticketName}
                      onChange={(e) => setTicketName(e.target.value)}
                      placeholder="Your name (optional)"
                      className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-white dark:bg-[#2d1261] px-3 py-2 text-xs text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                    />

                    <input
                      type="email"
                      required
                      value={ticketEmail}
                      onChange={(e) => setTicketEmail(e.target.value)}
                      placeholder="Your email *"
                      className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-white dark:bg-[#2d1261] px-3 py-2 text-xs text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                    />

                    <textarea
                      required
                      rows={5}
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="Describe how we can help with your NCLEX prep..."
                      className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-white dark:bg-[#2d1261] px-3 py-2 text-xs text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] resize-none"
                    />

                    {ticketError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-500/15 px-3 py-2 text-[11px] text-rose-700 dark:text-rose-200"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{ticketError}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={ticketSubmitting}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] disabled:opacity-65 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    {ticketSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending Ticket...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send to Support Desk</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                    {messages.map((m) => (
                      <div
                        key={m.id}
                        className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                            m.sender === 'user'
                              ? 'bg-[#7c3aed] text-white rounded-br-sm'
                              : 'bg-white dark:bg-[#2d1261] text-[#2e1065] dark:text-white border border-purple-100 dark:border-white/10 rounded-bl-sm'
                          }`}
                        >
                          <p>{m.text}</p>
                          {m.ctaHref && m.ctaLabel && (
                            <Link
                              href={m.ctaHref}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1 mt-2 text-[11px] font-bold text-[#2bb5ea] hover:underline"
                            >
                              <span>{m.ctaLabel}</span>
                              <ChevronRight className="w-3 h-3" />
                            </Link>
                          )}
                          {m.showLiveActions && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {tawkReady && (
                                <button
                                  type="button"
                                  onClick={handleLaunchLiveTawk}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2bb5ea] hover:bg-[#1ea4d8] text-white text-[11px] font-bold transition-colors cursor-pointer"
                                >
                                  <Headset className="w-3 h-3" />
                                  <span>Live Tawk.to</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleOpenSupportTicket(m.originalQuestion)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-[11px] font-bold transition-colors cursor-pointer"
                              >
                                <Mail className="w-3 h-3" />
                                <span>Send to Support</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Quick Reply Suggestions */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_REPLIES.map((q) => (
                        <button
                          key={q.label}
                          type="button"
                          onClick={() => handleQuickReply(q)}
                          className="px-2.5 py-1 rounded-full bg-white dark:bg-[#2d1261] border border-purple-200 dark:border-white/15 text-[11px] font-semibold text-[#7c3aed] dark:text-[#d8b4fe] hover:bg-[#f3e8ff] transition-colors cursor-pointer"
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form
                    onSubmit={handleSendMessage}
                    className="p-2.5 bg-white dark:bg-[#2d1261] border-t border-purple-100 dark:border-white/10 flex items-center gap-2 shrink-0"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Write a message..."
                      className="flex-1 rounded-xl border border-purple-100 dark:border-white/15 bg-[#faf8ff] dark:bg-[#1a083b] px-3 py-2 text-xs text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="w-9 h-9 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </>
              )}
            </div>
          )}

          {/* ── Inside Category FAQ Accordion View ── */}
          {view === 'faq' && selectedCategory && (
            <div className="flex flex-col max-h-[460px]">
              <div className="bg-gradient-to-r from-[#2e1065] to-[#4c1d95] px-4 py-3 text-white flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setView('home')}
                  aria-label="Back to FAQs"
                  className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="text-xs font-extrabold truncate">
                  {FAQ_BADGES[selectedCategory.category]?.label ?? selectedCategory.category}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-2">
                {selectedCategory.items.map((item, idx) => {
                  const open = openFaqIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(open ? null : idx)}
                        className="w-full px-3.5 py-3 text-left flex items-center justify-between gap-2 text-xs font-bold text-[#2e1065] dark:text-white cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 text-[#7c3aed] transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-3.5 pb-3 pt-0.5 text-[11.5px] text-slate-600 dark:text-purple-100/85 leading-relaxed border-t border-purple-50 dark:border-white/10">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Bottom-Right Floating Chat Trigger Button (Purple Theme) ── */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setView('home');
        }}
        aria-label={isOpen ? 'Close support chat' : 'Open Chat with us and FAQs'}
        aria-expanded={isOpen}
        className={`fixed bottom-6 right-6 z-50 group flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full shadow-xl transition-all duration-200 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-300 active:scale-95 cursor-pointer ${
          isOpen
            ? 'bg-slate-600 hover:bg-slate-700 text-white'
            : 'bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#7c3aed] hover:from-[#4c1d95] hover:to-[#6d28d9] text-white border border-white/20'
        }`}
      >
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c084fc] opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#38bdf8] border-2 border-white dark:border-[#1a083b]" />
          </span>
        )}

        {isOpen ? (
          <X className="h-5 w-5 stroke-[2.5]" />
        ) : (
          <MessageSquare className="h-6 w-6 stroke-[2.2] transition-transform duration-200 group-hover:scale-110" />
        )}
      </button>
    </>
  );
}
