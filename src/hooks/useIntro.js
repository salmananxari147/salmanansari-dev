import { createContext, createElement, useContext, useEffect, useState } from 'react';

const IntroContext = createContext({ phase: 'done' });

function readPhase() {
  if (typeof document === 'undefined') return 'done';
  const value = document.documentElement.getAttribute('data-intro');
  if (value === 'play' || value === 'opening' || value === 'reduce') return value;
  return 'done';
}

export function IntroProvider({ children }) {
  const [phase, setPhase] = useState(readPhase);

  useEffect(() => {
    const root = document.documentElement;
    const current = root.getAttribute('data-intro');
    if (!current || current === 'done') {
      setPhase('done');
      return undefined;
    }

    const finish = () => {
      window.clearTimeout(window.__introSafety);
      try {
        sessionStorage.removeItem('intro-played');
      } catch {
        /* ignore */
      }
      root.setAttribute('data-intro', 'done');
      document.body.style.overflow = '';
      document.getElementById('intro-boot')?.remove();
      setPhase('done');
    };

    if (current === 'reduce') {
      const timer = window.setTimeout(finish, 120);
      return () => window.clearTimeout(timer);
    }

    const lineDrawTime = 420;
    const holdTime = 160;
    const openTime = 800;
    const elapsed = Date.now() - (window.__introStart || Date.now());
    const untilOpen = Math.max(0, lineDrawTime + holdTime - elapsed);

    const openTimer = window.setTimeout(() => {
      root.setAttribute('data-intro', 'opening');
      setPhase('opening');
    }, untilOpen);

    const doneTimer = window.setTimeout(finish, untilOpen + openTime);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return createElement(IntroContext.Provider, { value: { phase } }, children);
}

export function useIntro() {
  return useContext(IntroContext);
}
