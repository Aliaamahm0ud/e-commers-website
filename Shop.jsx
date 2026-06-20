import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '8rem 0' }}>
      <p className="eyebrow">404</p>
      <h1 style={{ fontSize: 'var(--step-4)', margin: '0.3rem 0 1.5rem' }}>Page not found</h1>
      <p style={{ color: 'var(--color-ink-soft)', marginBottom: '2rem' }}>
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link to="/" className="btn">Back to home</Link>
    </div>
  )
}
