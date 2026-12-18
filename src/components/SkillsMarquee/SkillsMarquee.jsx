import { useState } from 'react';
import { skills } from '@/data/skills';
import { useReveal } from '@/hooks/useReveal';
import './SkillsMarquee.css';

export default function SkillsMarquee() {
  const [paused, setPaused] = useState(false);
  const ref = useReveal();
  return (
    <section ref={ref} className="marquee-block reveal" aria-label="Technologies">
      <p className="marquee-block__label">Technologies</p>
      <Row items={skills} paused={paused} setPaused={setPaused} />
      <Row items={[...skills].reverse()} reverse paused={paused} setPaused={setPaused} />
    </section>
  );
}

function Row({ items, reverse = false, paused, setPaused }) {
  const hold = (value) => () => setPaused(value);
  return (
    <div
      className={`marquee ${reverse ? 'is-reverse' : ''} ${paused ? 'is-paused' : ''}`}
      onMouseEnter={hold(true)}
      onMouseLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
      onPointerDown={hold(true)}
      onPointerUp={hold(false)}
      onPointerCancel={hold(false)}
    >
      <Track items={items} />
      <Track items={items} hidden />
    </div>
  );
}

function Track({ items, hidden = false }) {
  return (
    <ul className="marquee__track" aria-hidden={hidden || undefined}>
      {items.map((skill) => (
        <li key={`${hidden ? 'b' : 'a'}-${skill}`}>
          <span>{skill}</span>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
