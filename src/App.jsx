import { lazy } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import AppShell from '@/AppShell';
import Home from '@/pages/Home';

const About = lazy(() => import('@/pages/About'));
const Projects = lazy(() => import('@/pages/Projects'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Contact = lazy(() => import('@/pages/Contact'));
const Resume = lazy(() => import('@/pages/Resume'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppShell pages={{ Home, About, Projects, ProjectDetail, Contact, Resume, NotFound }} />
      </BrowserRouter>
    </HelmetProvider>
  );
}
