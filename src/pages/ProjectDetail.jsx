import { Link, useParams } from 'react-router-dom';
import Seo from '@/components/Seo/Seo';
import { getProject, groups } from '@/data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <main id="main" className="page">
        <Seo path={`/projects/${slug || ''}`} title="Project Not Found" description="This project is not on the site." />
        <div className="container">
          <h1>Project not found</h1>
          <p className="lede">That project is not in the list.</p>
          <Link className="btn btn-ghost" to="/projects">Back to Projects</Link>
        </div>
      </main>
    );
  }

  const group = groups.find((item) => item.id === project.category)?.title;

  const projectSchema = {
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
  };

  return (
    <main id="main" className="page">
      <Seo
        path={`/projects/${project.slug}`}
        title={project.title}
        description={project.summary}
        image={project.thumbnail}
        schema={projectSchema}
      />
      <div className="container container--narrow detail">
        <p className="eyebrow">{group}</p>
        <h1>{project.title}</h1>
        <p className="lede">{project.summary}</p>
        <img
          className="detail-shot"
          src={project.thumbnail}
          alt={`Screenshot and preview of ${project.title}`}
          width="1024"
          height="487"
          fetchPriority="high"
          decoding="async"
        />
        <h2>Overview</h2>
        <p>{project.overview}</p>
        <h2>Technologies</h2>
        <ul className="tag-row" aria-label="Project technologies">
          {project.stack.map((item) => (
            <li className="tag" key={item}>{item}</li>
          ))}
        </ul>
        <h2>Features</h2>
        <ul className="detail-points">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <h2>Challenge</h2>
        <p>{project.problem}</p>
        <h2>Solution</h2>
        <p>{project.solution}</p>
        <div className="btn-row">
          {project.live ? (
            <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </a>
          ) : null}
          <Link className="btn btn-ghost" to="/projects">Back to Projects</Link>
        </div>
      </div>
    </main>
  );
}
