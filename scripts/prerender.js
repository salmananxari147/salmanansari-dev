import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { projects } from '../src/data/projects.js';
import { siteUrl } from '../src/data/site.js';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const origin = (siteUrl || 'https://salmanansari.dev').replace(/\/$/, '');

function escapeXml(unsafe) {
  return String(unsafe || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function buildSeo(route) {
  let title = 'Salman Ansari — Full Stack Web Developer (.NET, PHP, MERN)';
  let desc =
    'Salman Ansari is an expert Full Stack Web Developer in Karachi, Pakistan specializing in ASP.NET Core, C#, PHP & WordPress, and MERN Stack. Explore live web applications, e-commerce platforms, and enterprise solutions.';
  let image = `${origin}/assets/profile2.png`;
  let type = 'website';

  const isProject = route.startsWith('/projects/');
  const projectSlug = isProject ? route.replace('/projects/', '') : null;
  const project = projectSlug ? projects.find((p) => p.slug === projectSlug) : null;

  if (route === '/about') {
    title = 'About Salman Ansari — Full Stack Web Developer';
    desc =
      'Learn about Salman Ansari, an experienced Full Stack Web Developer in Karachi, Pakistan proficient in ASP.NET Core, PHP, MySQL, React, and modern web architectures.';
  } else if (route === '/projects') {
    title = 'Selected Projects & Case Studies — Salman Ansari';
    desc =
      'Explore production web applications, live client storefronts, and enterprise systems built with ASP.NET Core, PHP, and MERN Stack by Salman Ansari.';
  } else if (route === '/resume') {
    title = 'Resume & Experience — Salman Ansari';
    desc =
      'Professional resume of Salman Ansari, Full Stack Web Developer in Karachi: technical education, internship experience, skills, and client projects.';
  } else if (route === '/contact') {
    title = 'Contact & Hire Salman Ansari — Full Stack Developer';
    desc =
      'Get in touch with Salman Ansari for web development contracts, freelance projects, or full-time opportunities. Reach out via WhatsApp, LinkedIn, or Email.';
  } else if (project) {
    title = `${project.title} — Salman Ansari`;
    desc = project.summary;
    image = `${origin}${project.thumbnail}`;
    type = 'article';
  }

  const url = `${origin}${route === '/' ? '' : route}`;

  // Breadcrumbs connecting pages in Google search results
  const breadcrumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` }];

  if (['/about', '/projects', '/resume', '/contact'].includes(route)) {
    const name = route.slice(1).charAt(0).toUpperCase() + route.slice(2);
    breadcrumbs.push({ '@type': 'ListItem', position: 2, name, item: url });
  } else if (project) {
    breadcrumbs.push({ '@type': 'ListItem', position: 2, name: 'Projects', item: `${origin}/projects` });
    breadcrumbs.push({ '@type': 'ListItem', position: 3, name: project.title, item: url });
  }

  const breadcrumbJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs,
  });

  // Project schema if project page
  const projectSchema = project
    ? `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: project.title,
        description: project.summary,
        applicationCategory: 'WebApplication',
        operatingSystem: 'All Modern Browsers',
        author: {
          '@type': 'Person',
          name: 'Salman Ansari',
        },
        url: project.live || undefined,
      })}</script>`
    : '';

  return `
    <title>${escapeXml(title)}</title>
    <meta name="title" content="${escapeXml(title)}" />
    <meta name="description" content="${escapeXml(desc)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Salman Ansari Portfolio" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeXml(title)}" />
    <meta property="og:description" content="${escapeXml(desc)}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${url}" />
    <meta name="twitter:title" content="${escapeXml(title)}" />
    <meta name="twitter:description" content="${escapeXml(desc)}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${breadcrumbJson}</script>
    ${projectSchema}
  `;
}

const vite = await createServer({
  root,
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error',
});

try {
  const { render } = await vite.ssrLoadModule('/src/prerender/entry.jsx');
  const routes = [
    '/',
    '/about',
    '/projects',
    '/resume',
    '/contact',
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  for (const route of routes) {
    const page = await render(route);
    const seoHtml = buildSeo(route);
    const file = route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, inject(template, page, seoHtml));
  }

  const missing = await render('/this-page-does-not-exist');
  const missingSeo = `
    <title>Page Not Found — Salman Ansari</title>
    <meta name="robots" content="noindex, nofollow" />
  `;
  writeFileSync(join(dist, '404.html'), inject(template, missing, missingSeo));
  console.log(`Prerendered ${routes.length + 1} pages with dynamic SEO & structured schemas.`);
} finally {
  await vite.close();
}

function inject(html, page, seoHtml) {
  return html
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, `<!--seo-->${seoHtml}<!--/seo-->`)
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
}
