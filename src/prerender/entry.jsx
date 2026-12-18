import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router';
import AppShell from '@/AppShell';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import ProjectDetail from '@/pages/ProjectDetail';
import Projects from '@/pages/Projects';
import Resume from '@/pages/Resume';

const pages = { Home, About, Projects, ProjectDetail, Contact, Resume, NotFound };

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <MemoryRouter initialEntries={[url]}>
        <AppShell pages={pages} />
      </MemoryRouter>
    </HelmetProvider>,
  );
  return { html };
}
