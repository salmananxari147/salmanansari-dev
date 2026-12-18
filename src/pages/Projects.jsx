import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import Reveal from '@/components/Reveal/Reveal';
import Seo from '@/components/Seo/Seo';
import { categories, projects } from '@/data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = projects.filter((project) => filter === 'all' || project.category === filter);

  return (
    <main id="main" className="page">
      <Seo
        path="/projects"
        title="Projects"
        description="Explore featured web applications, live client systems, and case studies developed by Salman Ansari across ASP.NET Core, PHP MySQL, and MERN Stack."
      />
      <div className="container">
        <p className="eyebrow">Projects</p>
        <h1>Selected Work</h1>
        <p className="lede">Systems and interfaces built with PHP, ASP.NET Core, and the MERN stack.</p>
        <div className="filters" role="toolbar" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        {visible.length ? (
          <div className="project-grid" key={filter}>
            {visible.map((project, index) => (
              <Reveal key={project.slug} delay={index * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="lede filter-empty">No frontend-only projects are listed yet. The current work sits in PHP, .NET, and MERN.</p>
        )}
      </div>
    </main>
  );
}
