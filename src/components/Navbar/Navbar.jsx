import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import { navLinks } from '@/data/nav';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const listRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [blob, setBlob] = useState({ x: 0, scale: 1, on: false });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, y / height) : 0);
      setScrolled(y > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const node = listRef.current?.querySelector('[aria-current="page"], .is-current');
    if (node) placeBlob(node);
  }, [location.pathname, location.hash]);

  const placeBlob = (node) => {
    const list = listRef.current;
    if (!list || !node) return;
    const parent = list.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    setBlob({ x: rect.left - parent.left, scale: rect.width / 72, on: true });
  };

  const current = (link) => {
    if (link.hash) return location.pathname === '/' && location.hash === link.hash;
    if (link.to === '/') return location.pathname === '/' && location.hash !== '#services';
    return location.pathname === link.to || location.pathname.startsWith(`${link.to}/`);
  };

  return (
    <header className={`dock ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="dock__pill">
        <span className="dock__progress" style={{ transform: `scaleX(${progress})` }} />

        {/* Left Side Logo from public/assets/projects */}
        <Link to="/" className="dock__logo" aria-label="Salman Ansari Home">
          <img
            src="/assets/projects/logo.png"
            alt="Salman Ansari Logo"
            className="dock__logo-img"
          />
        </Link>

        {/* Center Pill Nav Links for Desktop */}
        <nav
          className="dock__links"
          aria-label="Primary"
          ref={listRef}
          onMouseLeave={() => {
            const node = listRef.current?.querySelector('[aria-current="page"], .is-current');
            if (node) placeBlob(node);
          }}
        >
          <span
            className="dock__blob"
            style={{
              opacity: blob.on ? 1 : 0,
              transform: `translateX(${blob.x}px) scaleX(${blob.scale})`,
            }}
          />
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.to}
              aria-label={link.label}
              aria-current={current(link) ? 'page' : undefined}
              className={current(link) ? 'is-current' : undefined}
              onMouseEnter={(event) => placeBlob(event.currentTarget)}
              onFocus={(event) => placeBlob(event.currentTarget)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Hire Me right next to ThemeToggle */}
        <div className="dock__actions">
          <Link className="dock__hire" to="/contact">
            <span>Hire Me</span>
            <span className="dock__hire-arrow" aria-hidden="true">→</span>
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className={`dock__burger${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span />
            <span />
          </button>
        </div>
      </div>

      {open ? (
        <div className="nav-screen" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="nav-screen__inner">
            {navLinks.map((link, index) => (
              <Link
                key={link.id}
                to={link.to}
                className={current(link) ? 'is-current' : undefined}
                style={{ animationDelay: `${index * 45}ms` }}
              >
                {link.label}
              </Link>
            ))}
            <Link className="dock__hire nav-screen__hire" to="/contact" style={{ animationDelay: '260ms' }}>
              <span>Hire Me</span>
              <span className="dock__hire-arrow" aria-hidden="true">→</span>
            </Link>
            <button type="button" className="nav-screen__close" onClick={() => setOpen(false)}>
              ✕ Close
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}