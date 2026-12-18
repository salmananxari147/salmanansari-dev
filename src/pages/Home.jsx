import { Link } from 'react-router-dom';
import AboutBand from '@/components/AboutBand/AboutBand';
import Hero from '@/components/Hero/Hero';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import ResumeView from '@/components/Resume/ResumeView';
import Reveal from '@/components/Reveal/Reveal';
import Seo from '@/components/Seo/Seo';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import SkillsMarquee from '@/components/SkillsMarquee/SkillsMarquee';
import WhyHire from '@/components/WhyHire/WhyHire';
import { projects } from '@/data/projects';
import { services } from '@/data/services';

export default function Home() {
  return (
    <main id="main">
      <Seo
        path="/"
        title="Home"
        description="Salman Ansari is a Full Stack Web Developer in Karachi, Pakistan specializing in ASP.NET Core, C#, PHP & WordPress, and MERN Stack. Explore live web applications, e-commerce platforms, and enterprise solutions."
      />
      <Hero />
      <SkillsMarquee />
      <AboutBand />
      <section className="section section--wash section--services" id="services" aria-labelledby="services-title">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">Services</p>
              <h2 id="services-title">What I build</h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 110}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--wash section--work" aria-labelledby="featured-title">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="featured-title">Featured Projects</h2>
            </div>
            <Link className="btn btn-ghost section__head-btn" to="/projects">
              View All Projects →
            </Link>
          </div>
          <div className="project-grid">
            {projects.filter((project) => project.featured).map((project, index) => (
              <Reveal key={project.slug} delay={index * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--wash section--resume" id="resume" aria-labelledby="resume-title">
        <div className="container">
          <ResumeView />
        </div>
      </section>
      <WhyHire />
      <section className="section">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Let&apos;s build something great</h2>
            <Link className="btn btn-primary" to="/contact">Hire Me</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
