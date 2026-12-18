import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { education, experience } from '../src/data/education.js';
import { aboutCopy } from '../src/data/profile.js';
import { faq } from '../src/data/faq.js';
import { projects } from '../src/data/projects.js';
import { services } from '../src/data/services.js';
import { site, siteUrl } from '../src/data/site.js';
import { skillGroups, skills } from '../src/data/skills.js';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const origin = (siteUrl || 'https://example.com').replace(/\/$/, '');

if (!siteUrl) {
  console.warn('siteUrl in src/data/site.js is empty. Sitemap uses https://example.com until you set it.');
}

const knowledge = {
  profile: {
    name: site.name,
    role: site.role,
    location: site.location,
    socials: site.socials,
    formspree: site.formspree,
    about: aboutCopy,
  },
  pages: [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/resume', label: 'Resume' },
    { path: '/contact', label: 'Contact' },
  ],
  skills,
  skillGroups,
  education,
  experience,
  services,
  projects: projects.map((project) => ({
    slug: project.slug,
    path: `/projects/${project.slug}`,
    title: project.title,
    summary: project.summary,
    category: project.category,
    stack: project.stack,
    featured: project.featured,
    problem: project.problem,
    features: project.features,
    overview: project.overview,
    solution: project.solution,
    live: project.live || null,
    github: project.github || null,
  })),
  faq,
};

const generatedDir = join(root, 'src', 'generated');
mkdirSync(generatedDir, { recursive: true });
const json = `${JSON.stringify(knowledge, null, 2)}\n`;
writeFileSync(join(generatedDir, 'knowledge.json'), json);
writeFileSync(join(root, 'api', 'knowledge.json'), json);

const urls = [
  '/',
  '/about',
  '/projects',
  '/resume',
  '/contact',
  ...projects.map((project) => `/projects/${project.slug}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap);
writeFileSync(
  join(root, 'public', 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
);

const assetsDir = join(root, 'public', 'assets', 'projects');
mkdirSync(assetsDir, { recursive: true });

projects.forEach((project, index) => {
  const file = join(assetsDir, `${project.slug}.svg`);
  const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (current && !current.includes('PLACEHOLDER')) return;
  const title = escapeXml(project.title);
  const stack = escapeXml(project.stack.join(' · '));
  const shift = 40 + index * 28;
  writeFileSync(
    file,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <rect width="800" height="500" fill="#12151C"/>
  <circle cx="${620 - shift}" cy="90" r="78" fill="#6C63FF" opacity="0.45"/>
  <circle cx="${120 + shift}" cy="420" r="100" fill="#22D3EE" opacity="0.18"/>
  <rect x="48" y="150" width="280" height="150" rx="24" fill="#1C2130"/>
  <rect x="72" y="178" width="120" height="16" rx="8" fill="#22D3EE"/>
  <rect x="72" y="210" width="200" height="10" rx="5" fill="#E8EAF0" opacity="0.25"/>
  <rect x="300" y="190" width="420" height="220" rx="28" fill="#6C63FF" opacity="0.9"/>
  <text x="48" y="92" fill="#E8EAF0" font-family="Segoe UI, sans-serif" font-size="28" font-weight="700">${title}</text>
  <text x="48" y="124" fill="#A3A9B8" font-family="Segoe UI, sans-serif" font-size="16">${stack}</text>
</svg>
`,
  );
});

const logo = join(root, 'public', 'assets', 'logo.png');
if (!existsSync(logo)) {
  mkdirSync(dirname(logo), { recursive: true });
  writeFileSync(
    logo,
    Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    ),
  );
}

console.log(`Knowledge written for ${projects.length} projects.`);

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}
