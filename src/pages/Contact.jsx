import ContactForm from '@/components/ContactForm/ContactForm';
import Reveal from '@/components/Reveal/Reveal';
import Seo from '@/components/Seo/Seo';
import SocialIcons from '@/components/SocialIcons/SocialIcons';
import { site } from '@/data/site';
import '@/components/SocialIcons/SocialIcons.css';

export default function Contact() {
  return (
    <main id="main" className="page">
      <Seo
        path="/contact"
        title="Contact"
        description="Hire Salman Ansari, a full stack web developer in Karachi, Pakistan. GitHub, LinkedIn, and WhatsApp."
      />
      <div className="container contact-layout">
        <Reveal>
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Let&apos;s build something great</h1>
            <p className="lede">Based in {site.location}. Send a project note, or reach Salman directly.</p>
            <SocialIcons items={site.socials} />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </main>
  );
}
