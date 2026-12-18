import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '@/components/Reveal/Reveal';
import { academicEducation, currentEducation } from '@/data/education';
import { projects } from '@/data/projects';
import CvMenu from '@/components/CvMenu/CvMenu';
import { site } from '@/data/site';
import { skillGroups } from '@/data/skills';
import './Resume.css';

const tabs = [
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Professional Skills' },
  { id: 'projects', label: 'Projects' },
];

const icons = {
  study: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5 12 5l8 3.5L12 12 4 8.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8 10.5v4c1.2.9 2.6 1.4 4 1.4s2.8-.5 4-1.4v-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
  ),
  school: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V9l7-4 7 4v12M9 10h2M13 10h2M9 14h2M13 14h2M10 21v-4h4v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  screen: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 20h8M12 17v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
  ),
  work: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7" width="17" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
};

export default function ResumeView({ heading = 'h2' }) {
  const Title = heading;
  const [tab, setTab] = useState('education');
  const web = projects.filter((project) => project.category === 'php' || project.category === 'dotnet');
  const more = projects.filter((project) => project.category !== 'php' && project.category !== 'dotnet');
  const leftSkills = skillGroups.filter((group) => group.id === 'frontend' || group.id === 'tools');
  const rightSkills = skillGroups.filter((group) => group.id === 'backend' || group.id === 'databases');

  return (
    <div className="resume">
      <header className="resume-head">
        <div>
          <p className="eyebrow">{site.role}</p>
          <Title id="resume-title">My Resume</Title>
          <p className="lede">{site.name} · {site.location}</p>
        </div>
        <CvMenu variant="primary" />
      </header>

      <div className="resume-tabs" role="tablist" aria-label="Resume sections">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`resume-tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls={`resume-panel-${item.id}`}
            className={tab === item.id ? 'is-active' : undefined}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'education' ? (
        <div className="resume-panel" role="tabpanel" id="resume-panel-education" aria-labelledby="resume-tab-education">
          <div className="resume-columns">
            <section>
              <p className="eyebrow">Education</p>
              <h3>Academic Background</h3>
              <ol className="resume-rail">
                {academicEducation.map((item, index) => (
                  <Card
                    key={item.id}
                    icon={item.icon === 'school' ? icons.school : icons.study}
                    title={item.title}
                    meta={item.place}
                    text={item.detail}
                    delay={index * 100}
                  />
                ))}
              </ol>
            </section>
            <section>
              <p className="eyebrow">Ongoing Learning</p>
              <h3>Current Education</h3>
              <ol className="resume-rail">
                {currentEducation.map((item, index) => (
                  <Card
                    key={item.id}
                    icon={icons.screen}
                    title={item.title}
                    meta={item.place}
                    text={item.detail}
                    delay={index * 100}
                  />
                ))}
              </ol>
            </section>
          </div>
        </div>
      ) : null}

      {tab === 'skills' ? (
        <div className="resume-panel" role="tabpanel" id="resume-panel-skills" aria-labelledby="resume-tab-skills">
          <div className="resume-columns">
            <SkillColumn label="Interface" title="Frontend and tools" groups={leftSkills} />
            <SkillColumn label="Systems" title="Backend and data" groups={rightSkills} />
          </div>
        </div>
      ) : null}

      {tab === 'projects' ? (
        <div className="resume-panel" role="tabpanel" id="resume-panel-projects" aria-labelledby="resume-tab-projects">
          <div className="resume-columns">
            <ProjectColumn label="Web development" title="Application projects" items={web} />
            <ProjectColumn label="Also listed" title="More work" items={more} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Card({ icon, title, meta, text, delay }) {
  return (
    <Reveal as="li" delay={delay}>
      <div className="resume-card__top">
        <span className="resume-card__icon">{icon}</span>
        <div>
          <strong>{title}</strong>
          <span>{meta}</span>
        </div>
      </div>
      <p>{text}</p>
    </Reveal>
  );
}

function SkillColumn({ label, title, groups }) {
  return (
    <section>
      <p className="eyebrow">{label}</p>
      <h3>{title}</h3>
      <ol className="resume-rail">
        {groups.map((group, index) => (
          <Reveal as="li" key={group.id} delay={index * 100}>
            <div className="resume-card__top">
              <span className="resume-card__icon">{icons.code}</span>
              <div>
                <strong>{group.title}</strong>
                <span>{group.items.length} listed</span>
              </div>
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function ProjectColumn({ label, title, items }) {
  return (
    <section>
      <p className="eyebrow">{label}</p>
      <h3>{title}</h3>
      <ol className="resume-rail">
        {items.map((project, index) => (
          <Reveal as="li" key={project.slug} delay={index * 90}>
            <div className="resume-card__top">
              <span className="resume-card__icon">{icons.screen}</span>
              <div>
                <strong><Link to={`/projects/${project.slug}`}>{project.title}</Link></strong>
                <span>{project.stack.join(', ')}</span>
              </div>
            </div>
            <p>{project.summary}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
