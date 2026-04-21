import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, X } from 'lucide-react';
import {
  INACTIVITY_NUDGE_MS,
  MAX_AI_TURNS,
  WHATSAPP_NUDGE_AFTER_TURNS,
} from '../utils/hiringAssistant';
import { buildHiringAssistantFallbackReply } from '../utils/hiringAssistantFallback';
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_HREF } from '../utils/links';

const initialMessages = [
  {
    id: 'assistant-welcome',
    role: 'assistant',
    content:
      "Hi, I'm Rahmat Assistant. Ask about Rahmat's experience, projects, role fit, or hiring readiness.",
  },
];

function shouldUseLocalRepliesByDefault() {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.location.hostname.endsWith('netlify.app');
}

function HiringAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHelper, setShowHelper] = useState(true);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useLocalReplies, setUseLocalReplies] = useState(shouldUseLocalRepliesByDefault);
  const [previousResponseId, setPreviousResponseId] = useState('');
  const [turnCount, setTurnCount] = useState(0);
  const [hasShownWhatsappNudge, setHasShownWhatsappNudge] = useState(false);
  const [sessionCapped, setSessionCapped] = useState(false);
  const listRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!listRef.current) {
      return;
    }

    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [isLoading, messages]);

  useEffect(() => {
    if (!textareaRef.current) {
      return;
    }

    textareaRef.current.style.height = '0px';
    textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 140)}px`;
  }, [input]);

  useEffect(() => {
    if (!isOpen || turnCount === 0 || hasShownWhatsappNudge || sessionCapped) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      appendAssistantMessage(
        `If you'd like a faster follow-up, you can continue directly on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
        'whatsapp-idle-nudge',
      );
      setHasShownWhatsappNudge(true);
    }, INACTIVITY_NUDGE_MS);

    return () => window.clearTimeout(timeout);
  }, [hasShownWhatsappNudge, isOpen, sessionCapped, turnCount]);

  const appendAssistantMessage = (content, idPrefix = 'assistant') => {
    setMessages((current) => [
      ...current,
      {
        id: `${idPrefix}-${Date.now()}-${Math.round(Math.random() * 1000)}`,
        role: 'assistant',
        content,
      },
    ]);
  };

  const finalizeAssistantReply = (reply, idPrefix = 'assistant-reply') => {
    const nextTurn = turnCount + 1;

    setPreviousResponseId(reply.responseId || '');
    setTurnCount(nextTurn);
    appendAssistantMessage(reply.text, idPrefix);

    if (nextTurn >= WHATSAPP_NUDGE_AFTER_TURNS && !hasShownWhatsappNudge) {
      window.setTimeout(() => {
        appendAssistantMessage(
          `For a faster real conversation, you can also move this to WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
          'assistant-whatsapp-nudge',
        );
      }, 250);
      setHasShownWhatsappNudge(true);
    }

    if (reply.exhausted) {
      setSessionCapped(true);
    }
  };

  const submitMessage = async (rawMessage) => {
    const message = rawMessage.trim();

    if (!message || isLoading) {
      return;
    }

    if (turnCount >= MAX_AI_TURNS || sessionCapped) {
      setSessionCapped(true);
      appendAssistantMessage(
        `I've already covered the main hiring highlights here. For the quickest next step, please continue on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
        'assistant-cap',
      );
      setInput('');
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        content: message,
      },
    ]);
    setInput('');

    if (useLocalReplies) {
      finalizeAssistantReply(buildHiringAssistantFallbackReply(message), 'assistant-fallback');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          previousResponseId,
          turnCount,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.error) {
        throw new Error(result.error || 'Chat request failed');
      }

      finalizeAssistantReply(result, 'assistant-reply');
    } catch {
      setUseLocalReplies(true);
      finalizeAssistantReply(buildHiringAssistantFallbackReply(message), 'assistant-fallback');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await submitMessage(input);
  };

  const handleToggleAssistant = () => {
    setIsOpen((current) => {
      const next = !current;

      if (next) {
        setShowHelper(false);
      }

      return next;
    });
  };

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="assistant-panel fixed bottom-3 left-4 right-4 z-[80] flex h-[min(41rem,calc(100dvh-1.5rem))] min-h-0 w-auto flex-col overflow-hidden rounded-[2rem] sm:bottom-6 sm:left-auto sm:right-6 sm:h-[min(41rem,calc(100dvh-3rem))] sm:w-[24.5rem]"
          >
            <div className="assistant-header relative overflow-hidden px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="assistant-header-glow absolute inset-0" />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="assistant-avatar inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                      <Bot size={20} />
                    </span>
                    <div>
                      <p className="text-base font-semibold">Rahmat Assistant</p>
                      <p className="assistant-subtitle mt-1 text-xs uppercase tracking-[0.18em]">
                        Recruiter First-Round Helper
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 max-w-[18rem] text-sm leading-6 text-gray-200">
                    Ask about experience, projects, role fit, or next steps.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="assistant-close-button inline-flex h-10 w-10 items-center justify-center rounded-full transition"
                  aria-label="Close Rahmat Assistant"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              ref={listRef}
              className="assistant-body chat-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`assistant-bubble max-w-[86%] rounded-[1.5rem] px-4 py-3.5 text-sm leading-6 ${
                      message.role === 'user'
                        ? 'assistant-bubble--user rounded-br-md'
                        : 'assistant-bubble--assistant rounded-bl-md'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                  </div>
                </div>
              ))}

              {isLoading ? (
                <div className="flex justify-start">
                  <div className="assistant-bubble assistant-bubble--assistant rounded-[1.5rem] rounded-bl-md px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="assistant-loading-dot h-2.5 w-2.5 animate-pulse rounded-full" />
                      <span className="assistant-loading-dot h-2.5 w-2.5 animate-pulse rounded-full [animation-delay:120ms]" />
                      <span className="assistant-loading-dot h-2.5 w-2.5 animate-pulse rounded-full [animation-delay:240ms]" />
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="assistant-footer shrink-0 px-3 py-3 sm:px-4 sm:py-4">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="assistant-input-shell rounded-[1.6rem] p-3 sm:p-3.5">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && !event.shiftKey) {
                        event.preventDefault();
                        handleSubmit(event);
                      }
                    }}
                    placeholder="Ask about experience, projects, role fit, or next steps..."
                    className="chat-scrollbar min-h-[48px] w-full resize-none bg-transparent text-[14px] leading-7 outline-none placeholder:text-gray-400 sm:min-h-[60px] sm:text-[15px]"
                    rows="1"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="assistant-meta text-xs">
                    Recruiter-focused answers
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="assistant-send-button inline-flex h-11 w-11 items-center justify-center rounded-full transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:w-12"
                    aria-label="Send chat message"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </form>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="assistant-whatsapp-button mt-2 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-medium transition"
              >
                Connect on WhatsApp
              </a>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <div className="fixed bottom-5 right-4 z-[79] flex flex-col items-end gap-2 sm:bottom-6 sm:right-6 sm:flex-row sm:items-end sm:gap-3">
        {!isOpen && showHelper ? (
          <div className="assistant-helper-bubble flex w-[min(18rem,calc(100vw-5.5rem))] max-w-[18rem] items-start gap-3 px-4 py-3">
            <p className="flex-1 text-sm leading-6">Ask Rahmat Assistant or WhatsApp.</p>
            <button
              type="button"
              onClick={() => setShowHelper(false)}
              className="assistant-helper-close inline-flex h-8 w-8 items-center justify-center rounded-full transition"
              aria-label="Dismiss assistant hint"
            >
              <X size={14} />
            </button>
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleToggleAssistant}
          className={`assistant-launcher group inline-flex h-16 w-16 items-center justify-center rounded-full transition hover:scale-[1.03] ${
            isOpen ? 'pointer-events-none translate-y-3 opacity-0' : ''
          }`}
          aria-label={isOpen ? 'Close Rahmat Assistant' : 'Open Rahmat Assistant'}
        >
          <Bot size={24} className="transition group-hover:scale-110" />
        </button>
      </div>
    </>
  );
}

export default HiringAssistant;
