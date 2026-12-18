import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowIcon from '@/components/ArrowIcon';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  const hasLive = Boolean(project.live);
  const targetUrl = hasLive ? project.live : `/projects/${project.slug}`;

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.45,
        rootMargin: '-8% 0px -8% 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Extract clean domain for browser mockup top bar
  let domain = 'salmanansari.dev';
  try {
    if (project.live) {
      domain = new URL(project.live).hostname.replace(/^www\./, '');
    }
  } catch {
    domain = 'live-preview';
  }

  const linkProps = hasLive
    ? { href: targetUrl, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  const MediaWrapper = hasLive ? 'a' : Link;
  const TitleLink = hasLive ? 'a' : Link;
  const ActionButton = hasLive ? 'a' : Link;

  return (
    <article ref={cardRef} className={`work-card${inView ? ' is-inview' : ''}`}>
      <MediaWrapper
        className="work-card__media"
        {...(hasLive ? linkProps : { to: targetUrl })}
        aria-label={hasLive ? `Open live website of ${project.title}` : `Explore ${project.title}`}
        title={hasLive ? `Visit ${domain} ↗` : `View ${project.title}`}
      >
        {/* Browser Mockup Top Bar */}
        <div className="work-card__mock-bar" aria-hidden="true">
          <div className="work-card__mock-dots">
            <span className="mock-dot mock-dot--red" />
            <span className="mock-dot mock-dot--yellow" />
            <span className="mock-dot mock-dot--green" />
          </div>
          <div className="work-card__mock-address">
            <svg className="mock-lock" viewBox="0 0 16 16" width="9" height="9" fill="currentColor">
              <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1.5V4.5A3.5 3.5 0 0 0 8 1zm2 5H6V4.5a2 2 0 1 1 4 0V6z"/>
            </svg>
            <span className="mock-domain">{domain}</span>
          </div>
          <div className="work-card__mock-status">
            <span className="mock-pulse-dot" />
            <span className="mock-status-text">{hasLive ? 'LIVE' : 'PREVIEW'}</span>
          </div>
        </div>

        {/* Viewport with auto-scrolling website video effect on hover & mobile scroll */}
        <div className="work-card__viewport">
          <img
            className="work-card__scroll-img"
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            decoding="async"
          />
          {/* Animated playback scrubber simulating video player on hover / mobile view */}
          <div className="work-card__scrubber" aria-hidden="true">
            <div className="work-card__scrubber-fill" />
          </div>
        </div>

        <span className="work-card__media-badge">
          <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true" style={{ marginRight: '4px', display: 'inline-block', verticalAlign: '-1px' }}>
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          {hasLive ? 'Live Demo ↗' : 'View Project'}
        </span>
      </MediaWrapper>

      <div className="work-card__body">
        <h3 className="work-card__title">
          <TitleLink {...(hasLive ? linkProps : { to: targetUrl })}>
            {project.title}
          </TitleLink>
        </h3>

        <p className="work-card__desc">{project.summary}</p>

        <ul className="work-card__stack" aria-label="Technologies used">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="work-card__actions">
          <ActionButton
            className="btn btn-primary work-card__btn-live"
            {...(hasLive ? linkProps : { to: targetUrl })}
          >
            {hasLive ? 'Live Demo ↗' : 'View Project →'}
          </ActionButton>

          <ActionButton
            className="work-card__go"
            {...(hasLive ? linkProps : { to: targetUrl })}
            aria-label={hasLive ? `Open live website for ${project.title}` : `View details for ${project.title}`}
            title={hasLive ? 'Open Live Website' : 'View Project'}
          >
            <ArrowIcon />
          </ActionButton>
        </div>
      </div>
    </article>
  );
}
