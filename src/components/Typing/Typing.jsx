import { useTyping } from '@/hooks/useTyping';
import './Typing.css';

const ROLES = [
  'Full Stack Developer',
  'PHP + WordPress Developer',
  '.NET Developer',
  'React + Node Developer',
];

const LONGEST = `a ${ROLES.reduce((longest, role) => (role.length > longest.length ? role : longest))}`;

export default function Typing({ className = '', active = true }) {
  const text = useTyping(ROLES, {
    enabled: active,
    typeMs: 48,
    eraseMs: 25,
    holdMs: 1600,
    gapMs: 240,
  });

  return (
    <div className={`typing ${className}`.trim()}>
      <span className="sr-only">
        Full Stack Developer. PHP + WordPress Developer. .NET Developer. React + Node Developer.
      </span>
      <span className="typing__sizer" aria-hidden="true">
        {LONGEST}
      </span>
      <span className="typing__live" aria-hidden="true">
        <span className="typing__prefix">a </span>
        <span className="typing__text">{text}</span>
        <span className="typing__caret" />
      </span>
    </div>
  );
}
