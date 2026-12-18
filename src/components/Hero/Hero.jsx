import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { useIntro } from '@/hooks/useIntro';
import './Hero.css';

const STATS = [
  { value: '3+', label: 'Core Stacks', note: '.NET, PHP & MERN' },
  { value: '10+', label: 'Live Projects', note: 'Web apps & enterprise systems' },
  { value: '100%', label: 'Responsive', note: 'Fast & mobile-first UI' },
];

const ROLES = [
  'Full Stack Web Developer',
  'ASP.NET Core & C# Specialist',
  'PHP & WordPress Developer',
  'MERN Stack Engineer',
];

const NAME_WORDS = [
  { word: 'Hi,', type: 'lead', group: 'lead' },
  { word: "I'm", type: 'lead', group: 'lead' },
  { word: 'Salman', type: 'name', group: 'name' },
  { word: 'Ansari', type: 'name', group: 'name' },
];
const NAME_ACCESSIBLE = "Hi, I'm Salman Ansari";

function useHeroReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer;

    const check = () => {
      const state = root.getAttribute('data-intro');
      if (reduced || !state || state === 'opening' || state === 'done') {
        setReady(true);
        return true;
      }
      return false;
    };

    if (!check()) {
      observer = new MutationObserver(() => {
        if (check()) observer.disconnect();
      });
      observer.observe(root, { attributes: true, attributeFilter: ['data-intro'] });
    }

    const fallback = setTimeout(() => setReady(true), 2500);

    return () => {
      clearTimeout(fallback);
      if (observer) observer.disconnect();
    };
  }, []);

  return ready;
}

function useTypingRoles(roles, active) {
  const [state, setState] = useState({ text: '', roleIdx: 0, holding: false });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState({ text: roles[0], roleIdx: 0, holding: true });
      return undefined;
    }

    if (!active) return undefined;

    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#';
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = roles[roleIdx];

      if (!deleting) {
        charIdx += 1;
        const settled = word.slice(0, charIdx);
        const scramble =
          charIdx < word.length
            ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            : '';

        const isFull = charIdx === word.length;
        setState({ text: settled + scramble, roleIdx, holding: isFull });

        if (isFull) {
          deleting = true;
          timer = setTimeout(tick, 2100);
        } else {
          timer = setTimeout(tick, 44);
        }
      } else {
        charIdx -= 1;
        setState({ text: word.slice(0, charIdx), roleIdx, holding: false });

        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timer = setTimeout(tick, 280);
        } else {
          timer = setTimeout(tick, 22);
        }
      }
    };

    timer = setTimeout(tick, 3800);

    return () => clearTimeout(timer);
  }, [roles, active]);

  return state;
}

export default function Hero() {
  useIntro();

  const ready = useHeroReady();
  const { text: typed, roleIdx, holding } = useTypingRoles(ROLES, ready);
  const heroRef = useRef(null);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none)').matches;
    const hero = heroRef.current;

    if (isReduced || isTouch || !hero) return undefined;

    const step = () => {
      const c = currentRef.current;
      const t = targetRef.current;

      c.x += (t.x - c.x) * 0.06;
      c.y += (t.y - c.y) * 0.06;

      setTilt({ x: Number(c.x.toFixed(3)), y: Number(c.y.toFixed(3)) });

      if (Math.abs(t.x - c.x) > 0.002 || Math.abs(t.y - c.y) > 0.002) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
      }
    };

    const kick = () => {
      if (!animFrameRef.current) {
        animFrameRef.current = requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e) => {
      const rect = hero.getBoundingClientRect();

      targetRef.current = {
        x: Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))),
        y: Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))),
      };
      kick();
    };

    const onPointerLeave = () => {
      targetRef.current = { x: 0, y: 0 };
      kick();
    };

    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const hero = heroRef.current;
    if (!hero) return undefined;

    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        hero.style.setProperty('--hero-scroll', y.toFixed(1));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const haloTransform = `
    translate(-50%, 0)
    translate3d(${-tilt.x * 6}px, ${-tilt.y * 5}px, 0)
  `;

  const portraitTransform = `
    translate(-50%, 0)
    translate3d(${tilt.x * 8}px, ${tilt.y * 6}px, 0)
  `;

  const leftCardStyle = {
    transform: `translate3d(${tilt.x * 10}px, ${tilt.y * 8}px, 0)`,
  };

  const rightCardStyle = {
    transform: `translate3d(${tilt.x * 12}px, ${tilt.y * 10}px, 0)`,
  };

  let charIndex = -1;

  return (
    <section
      className={`hero${ready ? ' is-play' : ''}`}
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      <div className="container hero__layout">
        <div className="hero__header">
          <div className="hero-hello-badge hero-rise hero-rise--hello">
            <span>Hello! ✨</span>
          </div>

          {/* Desktop: Single line | Mobile: "Hi, I'm" on line 1, "Salman Ansari" on line 2 */}
          <h1 id="hero-title" className="hero-name" aria-label={NAME_ACCESSIBLE}>
            <span className="hero-name__line" aria-hidden="true">
              <span className="hero-name__group hero-name__group--lead">
                {NAME_WORDS.filter((item) => item.group === 'lead').map(({ word, type }) => (
                  <span key={word} className={`hero-name__w hero-name__w--${type}`}>
                    {word.split('').map((ch, i) => {
                      charIndex += 1;
                      return (
                        <span key={i} className="hero-name__l" data-l={ch} style={{ '--i': charIndex }}>
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>

              <span className="hero-name__group hero-name__group--name">
                {NAME_WORDS.filter((item) => item.group === 'name').map(({ word, type }) => (
                  <span key={word} className={`hero-name__w hero-name__w--${type}`}>
                    {word.split('').map((ch, i) => {
                      charIndex += 1;
                      return (
                        <span key={i} className="hero-name__l" data-l={ch} style={{ '--i': charIndex }}>
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          {/* Typing animation directly below */}
          <div className="hero-role-wrap hero-rise hero-rise--role">
            <div className={`hero-role-pill${holding ? ' is-holding' : ''}`}>
              <span className="hero-role-pill__dot" aria-hidden="true" />
              <span className="hero-role-pill__tag" aria-hidden="true">&lt;/&gt;</span>

              <h2 className="hero-typing-subtitle">
                <span className="sr-only">
                  Full Stack Web Developer. ASP.NET Core &amp; C# Specialist. PHP &amp; WordPress Developer. MERN Stack Engineer.
                </span>
                <span className="hero-typing-text" aria-hidden="true">
                  {typed.split('').map((ch, i) => (
                    <span
                      key={`${roleIdx}-${i}`}
                      className={`hero-char${!holding && i === typed.length - 1 ? ' is-scramble' : ''}`}
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
                <span className="hero-caret" aria-hidden="true" />
              </h2>

              <span key={roleIdx} className="hero-role-pill__progress" aria-hidden="true" />
            </div>
          </div>

          {/* Mobile Social Links */}
          <div className="hero-socials-mobile hero-rise hero-rise--chips">
            {site.socials.filter((s) => ['github', 'linkedin', 'whatsapp'].includes(s.id)).map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-chip"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Portrait Stage */}
        <div className="hero-stage">
          <div
            className="hero-backdrop-circle"
            style={{ transform: haloTransform }}
            aria-hidden="true"
          >
            <div className="hero-studio-halo__ambient" />
            <div className="hero-studio-halo__ring" />
            <div className="hero-studio-halo__core" />
            <div className="hero-studio-halo__light" />
          </div>

          <div className="hero-stage-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          {/* Left Quote Card */}
          <div className="hero-quote-box hero-rise hero-rise--quote" style={leftCardStyle}>
            <span className="hero-quote-mark" aria-hidden="true">&ldquo;</span>
            <p className="hero-quote-desc">
              Rare talent who understands both the user experience and the complex engineering logic behind it.
            </p>
            <div className="hero-quote-meta">
              <span className="hero-quote-dot" aria-hidden="true" />
              <span>Full Stack Craftsmanship</span>
            </div>
          </div>

          {/* Portrait */}
          <div className="hero-portrait" style={{ transform: portraitTransform }}>
            <div className="hero-portrait__arch">
              <div className="hero-portrait__backlight" />
              <img
                src="/assets/profile2.png"
                alt="Salman Ansari - Full Stack Web Developer"
                className="hero-portrait__img"
                width="432"
                height="578"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>

          {/* Right Information Card */}
          <div className="hero-right-badge hero-rise hero-rise--badge" style={rightCardStyle}>
            <span className="hero-badge-tag">Open for Opportunities</span>
            <span className="hero-badge-location">📍 Karachi, Pakistan</span>
            <div className="hero-badge-links">
              {site.socials.filter((s) => ['github', 'linkedin', 'whatsapp'].includes(s.id)).map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-badge-link"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics */}
        <ul className="hero-stats hero-rise hero-rise--badge" aria-label="Key Highlights">
          {STATS.map((s) => (
            <li key={s.label} className="hero-stat">
              <strong className="hero-stat__value">{s.value}</strong>
              <span className="hero-stat__label">{s.label}</span>
              <span className="hero-stat__note">{s.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}