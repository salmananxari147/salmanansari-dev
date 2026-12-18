import { Fragment } from 'react';
import { Link } from 'react-router-dom';

export function RichText({ text }) {
  const blocks = text.split(/\n{2,}/);
  return blocks.map((block, index) => {
    const lines = block.split('\n').filter((line) => line.trim());
    const list = lines.length > 0 && lines.every((line) => line.trim().startsWith('- '));
    if (list) {
      return (
        <ul key={index}>
          {lines.map((line) => (
            <li key={line}>{inline(line.replace(/^\s*-\s*/, ''), `${index}-${line}`)}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{inline(block, String(index))}</p>;
  });
}

function inline(text, key) {
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
  const parts = text.split(pattern);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${key}-${index}`}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('/')) return <Link key={`${key}-${index}`} to={href}>{label}</Link>;
      if (/^https?:\/\//.test(href)) {
        return (
          <a key={`${key}-${index}`} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      }
      return <Fragment key={`${key}-${index}`}>{label}</Fragment>;
    }
    return <Fragment key={`${key}-${index}`}>{part}</Fragment>;
  });
}

export function stripHandoff(text) {
  const handoff = text.includes('[[handoff]]');
  return { handoff, content: text.replaceAll('[[handoff]]', '').trim() };
}
