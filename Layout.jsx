import { Link } from 'react-router-dom'
import { categories } from '../data/products.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="wordmark footer-wordmark">LUNARA</p>
          <p className="footer-tagline">
            Pieces built to outlast a season. Designed in small runs, made to be worn for years.
          </p>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Shop</p>
          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link to={`/shop/${cat.id}`}>{cat.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Help</p>
          <ul>
            <li><Link to="/orders">Track an order</Link></li>
            <li><Link to="/shop">Shipping &amp; returns</Link></li>
            <li><Link to="/shop">Size guide</Link></li>
            <li><Link to="/shop">Contact us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Stay in touch</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
            <input id="newsletter-email" type="email" placeholder="Email address" required />
            <button type="submit" className="btn-outline newsletter-btn">Join</button>
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} LUNARA. All rights reserved.</p>
        <p>Made for a client demo &mdash; sample storefront.</p>
      </div>
    </footer>
  )
}
