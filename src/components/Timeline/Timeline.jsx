import { education } from '@/data/education';
import { useReveal } from '@/hooks/useReveal';
import './Timeline.css';

export default function Timeline() {
  const ref = useReveal();
  return (
    <ol ref={ref} className="timeline reveal">
      {education.map((item) => (
        <li key={item.id}>
          <p className="timeline__when">{item.period}</p>
          <h3>{item.title}</h3>
          <p className="timeline__place">{item.place}</p>
          <p>{item.detail}</p>
        </li>
      ))}
    </ol>
  );
}
