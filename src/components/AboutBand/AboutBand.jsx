import Reveal from '@/components/Reveal/Reveal';
import { aboutCopy } from '@/data/profile';
import { skills } from '@/data/skills';
import './AboutBand.css';

const points = [
  { id: 'approach', label: 'Approach', text: aboutCopy.approach },
  { id: 'focus', label: 'Project work', text: aboutCopy.focus },
  {
    id: 'stack',
    label: 'Both sides',
    text: 'Frontend layout and interaction, then PHP/MySQL, React and Node, or ASP.NET Core for the data and logic.',
  },
];

export default function AboutBand() {
  return (
    <section className="section section--wash" id="about" aria-labelledby="about-title">
      <div className="container">
        <p className="eyebrow">Behind the code</p>
        <h2 id="about-title">How I build</h2>
        <p className="lede build-lead">{aboutCopy.intro}</p>
        <div className="build-grid">
          {points.map((point, index) => (
            <Reveal key={point.id} delay={index * 100}>
              <article>
                <h3>{point.label}</h3>
                <p>{point.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <ul className="build-skills" aria-label="Technologies">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
