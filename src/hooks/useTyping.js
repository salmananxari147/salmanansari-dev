import { useEffect, useState } from 'react';

const DEFAULT_PHRASES = [
  'Full Stack Web Developer',
  'PHP + WordPress Developer',
  '.NET Developer',
  'React Developer',
];

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useTyping(phrases = DEFAULT_PHRASES, options = {}) {
  const {
    typeMs = 52,
    eraseMs = 28,
    holdMs = 1400,
    gapMs = 280,
    startDelay = 280,
    enabled = true,
  } = options;

  const [text, setText] = useState('');

  useEffect(() => {
    if (!enabled) return undefined;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (media.matches) {
      setText(phrases[0] ?? '');
      return undefined;
    }

    let phraseIndex = 0;
    let count = 0;
    let mode = 'wait';
    let timer = 0;
    let cancelled = false;

    const schedule = (delay) => {
      timer = window.setTimeout(step, delay);
    };

    const step = () => {
      if (cancelled) return;
      const phrase = phrases[phraseIndex] ?? '';

      if (mode === 'wait') {
        mode = 'type';
        schedule(startDelay);
        return;
      }

      if (mode === 'type') {
        count += 1;
        setText(phrase.slice(0, count));
        if (count >= phrase.length) {
          mode = 'hold';
          schedule(holdMs);
        } else {
          const typed = phrase[count - 1];
          schedule(typed === ' ' ? typeMs + 36 : typeMs);
        }
        return;
      }

      if (mode === 'hold') {
        mode = 'erase';
        schedule(eraseMs);
        return;
      }

      if (mode === 'erase') {
        count -= 1;
        setText(phrase.slice(0, Math.max(count, 0)));
        if (count <= 0) {
          phraseIndex = (phraseIndex + 1) % phrases.length;
          mode = 'gap';
          schedule(gapMs);
        } else {
          schedule(eraseMs);
        }
        return;
      }

      mode = 'type';
      schedule(typeMs);
    };

    schedule(0);

    const onChange = () => {
      if (!prefersReducedMotion()) return;
      cancelled = true;
      window.clearTimeout(timer);
      setText(phrases[0] ?? '');
    };

    media.addEventListener('change', onChange);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      media.removeEventListener('change', onChange);
    };
  }, [enabled, phrases, typeMs, eraseMs, holdMs, gapMs, startDelay]);

  return text;
}
