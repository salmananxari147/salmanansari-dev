import { Link } from 'react-router-dom';
import Seo from '@/components/Seo/Seo';

export default function NotFound() {
  return (
    <main id="main" className="page">
      <Seo path="/404" title="Page not found" description="This address is not part of Salman Ansari's portfolio." />
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>This page is not on the map</h1>
        <p className="lede">The address does not match a page in this portfolio.</p>
        <div className="btn-row">
          <Link className="btn btn-primary" to="/">Back home</Link>
        </div>
      </div>
    </main>
  );
}
