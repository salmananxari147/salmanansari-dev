import { Helmet } from 'react-helmet-async';
import { site, siteUrl } from '@/data/site';

export default function Seo({
  title,
  description,
  path = '/',
  image = '/assets/profile2.png',
  type = 'website',
  schema = null,
}) {
  const origin = (siteUrl || 'https://salmanansari.dev').replace(/\/$/, '');
  const url = `${origin}${path}`;
  const fullTitle = path === '/' ? `${site.name} — Full Stack Web Developer (.NET, PHP, MERN)` : `${title} — ${site.name}`;
  const metaDesc =
    description ||
    'Salman Ansari is an expert Full Stack Web Developer in Karachi, Pakistan specializing in ASP.NET Core, C#, PHP & WordPress, and MERN Stack.';
  const imageUrl = image.startsWith('http') ? image : `${origin}${image}`;

  // Interconnected BreadcrumbList Schema to connect all pages in Google Search
  const pathParts = path.split('/').filter(Boolean);
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
  ];

  if (pathParts.length === 1) {
    const sectionName = pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1);
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: sectionName,
      item: url,
    });
  } else if (pathParts.length >= 2) {
    breadcrumbItems.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${origin}/projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: url,
      }
    );
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  // Site navigation schema connecting all primary pages
  const siteNavSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Portfolio Navigation',
    itemListElement: [
      { '@type': 'SiteNavigationElement', position: 1, name: 'Home', url: `${origin}/` },
      { '@type': 'SiteNavigationElement', position: 2, name: 'About', url: `${origin}/about` },
      { '@type': 'SiteNavigationElement', position: 3, name: 'Projects', url: `${origin}/projects` },
      { '@type': 'SiteNavigationElement', position: 4, name: 'Resume', url: `${origin}/resume` },
      { '@type': 'SiteNavigationElement', position: 5, name: 'Contact', url: `${origin}/contact` },
    ],
  };

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={metaDesc} />
      <meta
        name="keywords"
        content="Salman Ansari, Full Stack Developer, Web Developer Karachi, ASP.NET Core, C#, PHP Developer, WordPress, MERN Stack, React, Node.js, SQL Server, MySQL, NexaDesk, Junaid Brothers"
      />
      <meta name="author" content="Salman Ansari" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Salman Ansari — Portfolio" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Interconnected Structured Data */}
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(siteNavSchema)}</script>
      {schema ? <script type="application/ld+json">{JSON.stringify(schema)}</script> : null}
    </Helmet>
  );
}
