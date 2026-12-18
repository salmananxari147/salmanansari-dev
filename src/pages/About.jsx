import { Link } from 'react-router-dom';
import ResumeView from '@/components/Resume/ResumeView';
import Reveal from '@/components/Reveal/Reveal';
import Seo from '@/components/Seo/Seo';
import { aboutCopy } from '@/data/profile';

export default function About() {
  return (
    <main id="main" className="page">
      <Seo
        path="/about"
        title="About"
        description="About Salman Ansari, a web developer in Karachi working with PHP, React, Node.js, and ASP.NET Core."
      />
      <div className="container">
        <p className="eyebrow">About</p>
        <h1>About Me</h1>
        <p className="lede">{aboutCopy.intro}</p>
        <div className="about-points">
          <Reveal>
            <h3>Approach</h3>
            <p>{aboutCopy.approach}</p>
          </Reveal>
          <Reveal>
            <h3>Project focus</h3>
            <p>{aboutCopy.focus}</p>
          </Reveal>
        </div>
        <ResumeView />
        <p className="about-links">
          <Link className="btn btn-ghost about-projects-btn" to="/projects">
            View All Projects →
          </Link>
        </p>
      </div>
    </main>
  );
}
