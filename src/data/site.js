/**
 * Set siteUrl to the live domain before deploy (no trailing slash).
 * Sitemap, canonical, and Open Graph URLs use it.
 */
export const siteUrl = 'https://salmanansari.dev';

export const site = {
  name: 'Salman Ansari',
  role: 'Full Stack Web Developer',
  tagline: 'Expert in ASP.NET Core, C#, PHP, WordPress & MERN Stack',
  location: 'Karachi, Pakistan',
  formspree: 'https://formspree.io/f/mjkkjvoq',
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/salmananxari147' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/salman-ansari-8a1a7a338/' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/salmanansari.web/' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/salmanansari.web' },
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/923229011489' },
  ],
};

export const pages = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/resume', label: 'Resume' },
  { path: '/contact', label: 'Contact' },
];
