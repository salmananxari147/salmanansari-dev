import { Link } from 'react-router-dom';
import ArrowIcon from '@/components/ArrowIcon';
import './ServiceCard.css';

export default function ServiceCard({ service }) {
  return (
    <Link className="service-card" to={service.href}>
      <div className="service-card__copy">
        <p className="service-card__index">{service.number}</p>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
     <div className="service-card__visual">
  <img
    src={service.image}
    alt={service.title}
    className="service-art"
  />
</div>
      <span className="service-card__go">
        <ArrowIcon />
      </span>
    </Link>
  );
}

function Visual({ id }) {
  if (id === 'php') {
    return (
      <svg viewBox="0 0 640 360" className="service-art">
        <rect width="640" height="360" fill="#12151C" />
        <rect x="36" y="40" width="340" height="220" rx="22" fill="#1c2130" />
        <rect x="58" y="68" width="120" height="64" rx="12" fill="#6C63FF" />
        <rect x="192" y="68" width="150" height="18" rx="8" fill="#22D3EE" opacity="0.85" />
        <rect x="58" y="156" width="280" height="12" rx="6" fill="#E8EAF0" opacity="0.22" />
        <rect x="58" y="182" width="210" height="12" rx="6" fill="#E8EAF0" opacity="0.14" />
        <rect x="300" y="120" width="280" height="190" rx="28" fill="#6C63FF" opacity="0.88" />
      </svg>
    );
  }
  if (id === 'dotnet') {
    return (
      <svg viewBox="0 0 640 360" className="service-art">
        <rect width="640" height="360" fill="#12151C" />
        <rect x="48" y="48" width="250" height="260" rx="24" fill="#1c2130" />
        <rect x="72" y="78" width="150" height="16" rx="8" fill="#22D3EE" />
        <rect x="72" y="112" width="190" height="12" rx="6" fill="#E8EAF0" opacity="0.2" />
        <rect x="72" y="138" width="160" height="12" rx="6" fill="#E8EAF0" opacity="0.14" />
        <rect x="250" y="36" width="330" height="200" rx="28" fill="#6C63FF" />
        <circle cx="470" cy="280" r="48" fill="#22D3EE" opacity="0.85" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 360" className="service-art">
      <rect width="640" height="360" fill="#12151C" />
      <rect x="40" y="48" width="360" height="230" rx="24" fill="#1c2130" />
      <path d="M68 92h160M68 118h110" stroke="#22D3EE" strokeWidth="10" strokeLinecap="round" />
      <rect x="280" y="110" width="300" height="190" rx="28" fill="#6C63FF" />
    </svg>
  );
}
