import { Link } from 'react-router-dom';
import SocialIcons from '@/components/SocialIcons/SocialIcons';
import { navLinks } from '@/data/nav';
import { site } from '@/data/site';
import '@/components/SocialIcons/SocialIcons.css';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__name">{site.name}</p>
          <p className="footer__meta">{site.role}</p>
          <p className="footer__meta">{site.location}</p>
        </div>
        <nav aria-label="Footer">
          {navLinks.map((link) => (
            <Link key={link.id} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
        <SocialIcons items={site.socials} />
      </div>
    </footer>
  );
}
