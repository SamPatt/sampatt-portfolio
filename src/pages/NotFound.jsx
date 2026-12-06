import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="primary-container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1>404 — Page Not Found</h1>
      <p style={{ margin: '1rem 0 2rem', color: 'var(--text-muted)' }}>
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/">Home</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/animations">Animations</Link>
      </div>
    </div>
  );
}

export default NotFound;
