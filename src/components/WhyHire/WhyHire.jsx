import Reveal from '@/components/Reveal/Reveal';
import { whyHire } from '@/data/why';
import './WhyHire.css';

const icons = {
  projects: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5h16M4 12h16M4 16.5h10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
  ),
  fullstack: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 6l-2 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  ui: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M4 9h16" stroke="currentColor" strokeWidth="1.7" /></svg>
  ),
  learning: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5 12 5l8 3.5L12 12 4 8.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M8 10.5v4.2c1.2 1 2.6 1.5 4 1.5s2.8-.5 4-1.5v-4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
  ),
};

export default function WhyHire() {
  return (
    <section className="section section--wash section--why" aria-labelledby="why-title">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="eyebrow">Why hire me</p>
            <h2 id="why-title">How the work gets done</h2>
          </div>
        </div>
        <div className="why-grid">
          {whyHire.map((item, index) => (
            <Reveal key={item.id} delay={index * 110}>
              <article className="why-card">
                <div className="why-card__top">
                  <span>{item.number}</span>
                  {icons[item.id]}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
