import { Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import AIAssistant from '@/components/AIAssistant/AIAssistant';
import Background from '@/components/Background/Background';
import Footer from '@/components/Footer/Footer';
import Navbar from '@/components/Navbar/Navbar';
import WhatsAppFab from '@/components/WhatsAppFab/WhatsAppFab';
import { IntroProvider } from '@/hooks/useIntro';
import { ThemeProvider } from '@/hooks/useTheme';

export default function AppShell({ pages }) {
  const { Home, About, Projects, ProjectDetail, Contact, Resume, NotFound } = pages;

  return (
    <ThemeProvider>
      <IntroProvider>
        <Background />
        <CursorGlow />
        <div className="app-shell">
          <a className="skip-link" href="#main">Skip to content</a>
          <Navbar />
          <AnimatedRoutes pages={{ Home, About, Projects, ProjectDetail, Contact, Resume, NotFound }} />
          <Footer />
          <div className="fab-rail">
            <WhatsAppFab />
            <AIAssistant />
          </div>
        </div>
      </IntroProvider>
    </ThemeProvider>
  );
}

function AnimatedRoutes({ pages }) {
  const location = useLocation();

  useEffect(() => {
    let cancelled = false;
    const run = (tries) => {
      if (cancelled) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) {
          target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          return;
        }
        if (tries < 10) window.setTimeout(() => run(tries + 1), 60);
        return;
      }
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };
    run(0);
    return () => {
      cancelled = true;
    };
  }, [location.pathname, location.hash]);

  return (
    <div key={location.pathname} className="route-anim">
      <Suspense fallback={<div className="page-fallback" role="status">Loading</div>}>
        <Routes location={location}>
          <Route path="/" element={<pages.Home />} />
          <Route path="/about" element={<pages.About />} />
          <Route path="/projects" element={<pages.Projects />} />
          <Route path="/projects/:slug" element={<pages.ProjectDetail />} />
          <Route path="/contact" element={<pages.Contact />} />
          <Route path="/resume" element={<pages.Resume />} />
          <Route path="*" element={<pages.NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

function CursorGlow() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;
    const node = document.createElement('div');
    node.className = 'cursor-glow';
    document.body.appendChild(node);
    const move = (event) => {
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      node.remove();
    };
  }, []);
  return null;
}
