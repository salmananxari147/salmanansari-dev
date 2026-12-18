import { lazy, Suspense, useEffect, useState } from 'react';
import { aiLabels } from '@/data/aiLabels';
import './AIAssistant.css';

const AIChatWindow = lazy(() => import('./AIChatWindow'));
const DISMISS_KEY = 'salman-ai-label-off';

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [labelIndex, setLabelIndex] = useState(0);
  const [showLabel, setShowLabel] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === '1') setDismissed(true);
    } catch {
      /* ignore */
    }
    const idle = window.requestIdleCallback?.(() => {
      import('./AIChatWindow');
    });
    const timer = window.setTimeout(() => import('./AIChatWindow'), 2500);
    return () => {
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (dismissed || open) return undefined;
    let shown = 0;
    let timer = 0;
    const reveal = () => {
      setShowLabel(true);
      setLabelIndex((current) => (shown === 0 ? 0 : (current + 1) % aiLabels.length));
      shown += 1;
      if (shown >= 3) window.clearInterval(timer);
    };
    const start = window.setTimeout(() => {
      reveal();
      timer = window.setInterval(reveal, 6000);
    }, 4000);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [dismissed, open]);

  const dismiss = () => {
    setDismissed(true);
    setShowLabel(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="ai-anchor">
      {showLabel && !open && !dismissed ? (
        <button type="button" className="ai-bubble" onClick={dismiss}>
          {aiLabels[labelIndex]}
          <span className="sr-only">Dismiss suggestion</span>
        </button>
      ) : null}
      <button type="button" className="ai-fab" aria-expanded={open} onClick={() => { setOpen(true); setShowLabel(false); }}>
        <span className="sr-only">Ask Salman&apos;s AI</span>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path fill="currentColor" d="M12 3.2 13.4 8l4.8 1.4L13.4 11 12 15.8 10.6 11 5.8 9.4 10.6 8 12 3.2Zm6 9.2.7 2.4 2.4.7-2.4.7-.7 2.4-.7-2.4-2.4-.7 2.4-.7.7-2.4Z" />
        </svg>
      </button>
      {open ? (
        <Suspense fallback={null}>
          <AIChatWindow onClose={() => setOpen(false)} />
        </Suspense>
      ) : null}
    </div>
  );
}
