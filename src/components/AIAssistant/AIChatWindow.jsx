import { useEffect, useId, useRef, useState } from 'react';
import { starterChips } from '@/data/aiLabels';
import { lookupPortfolio } from '@/lib/localAssistant';
import { RichText } from './richText';
import './AIChatWindow.css';

const CHAT_KEY = 'salman-ai-chat';

export default function AIChatWindow({ onClose }) {
  const titleId = useId();
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const [messages, setMessages] = useState(() => readChat());
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    sessionStorage.setItem(CHAT_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const focusable = () => [...panel.querySelectorAll('button, a, input, textarea')].filter((node) => !node.disabled);
    focusable()[0]?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    panel.addEventListener('keydown', onKey);
    return () => panel.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  const previousQuestion = (history) =>
    [...history].reverse().find((item) => item.role === 'user')?.content || '';

  const send = (text) => {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setBusy(true);

    setTimeout(() => {
      const known = lookupPortfolio(content, previousQuestion(messages));
      setMessages([...next, { role: 'assistant', content: known.text }]);
      setBusy(false);
    }, 280);
  };

  return (
    <div className="ai-window" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <header className="ai-window__bar">
        <div className="ai-window__title-wrap">
          <strong id={titleId}>Salman&apos;s Assistant</strong>
          <span className="ai-window__online">
            Online
          </span>
        </div>
        <button type="button" className="ai-window__close-btn" onClick={onClose} aria-label="Close chat">×</button>
      </header>

      <div className="ai-window__log" ref={listRef} aria-live="polite">
        {messages.length === 0 ? (
          <div className="ai-welcome">
            <p className="ai-welcome__greeting">Assalam-o-Alaikum! 👋</p>
            <p>I am Salman Ansari&apos;s AI Assistant. Ask me anything about Salman&apos;s projects, technical skills, education, or hiring him.</p>
          </div>
        ) : null}
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`ai-msg is-${message.role}`}>
            {message.role === 'assistant' ? <RichText text={message.content} /> : <p>{message.content}</p>}
          </div>
        ))}
        {busy ? (
          <div className="ai-msg is-assistant ai-typing-wrap">
            <p className="ai-dots" aria-hidden="true"><span /><span /><span /></p>
          </div>
        ) : null}
      </div>

      {/* Bottom unified dock for chips and input */}
      <div className="ai-bottom-dock">
        <div className="ai-chips" aria-label="Suggested questions">
          {starterChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className="ai-chip"
              onClick={() => send(chip.query)}
              disabled={busy}
            >
              <span className="ai-chip__icon" aria-hidden="true">{chip.icon}</span>
              <span className="ai-chip__label">{chip.label}</span>
            </button>
          ))}
        </div>

        <form
          className="ai-compose"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <label className="sr-only" htmlFor="ai-input">Ask a question</label>
          <div className="ai-compose__input-row">
            <textarea
              id="ai-input"
              rows="1"
              maxLength={500}
              value={input}
              placeholder="Ask anything about Salman..."
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  send(input);
                }
              }}
            />
            <button type="submit" className="ai-compose__send-btn" disabled={busy || !input.trim()} aria-label="Send message">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <div className="ai-compose__footer">
            <button type="button" className="ai-compose__clear-btn" onClick={() => { setMessages([]); sessionStorage.removeItem(CHAT_KEY); }}>
              Clear Chat
            </button>
            <span className="ai-compose__tagline">Salman Ansari Portfolio AI</span>
          </div>
        </form>
      </div>
    </div>
  );
}

function readChat() {
  try {
    const raw = sessionStorage.getItem(CHAT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
