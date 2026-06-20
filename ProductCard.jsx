import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { categories } from '../data/products.js'
import './Header.css'

export default function Header() {
  const { itemCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const navigate = useNavigate()

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchValue.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchValue.trim())}`)
      setSearchOpen(false)
      setSearchValue('')
    }
  }

  return (
    <header className="site-header">
      <div className="announcement-bar">
        Complimentary shipping on orders over $150 — no code needed
      </div>

      <div className="container header-row">
        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
        </button>

        <Link to="/" className="wordmark">LUNARA</Link>

        <nav className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>
                <NavLink
                  to={`/shop/${cat.id}`}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                  onClick={() => setMenuOpen(false)}
                >
                  {cat.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
                All
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
          >
            <SearchIcon />
          </button>
          <Link to="/orders" className="icon-btn" aria-label="My orders">
            <OrdersIcon />
          </Link>
          <Link to="/cart" className="icon-btn cart-btn" aria-label={`Cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}>
            <BagIcon />
            {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="search-panel container">
          <form onSubmit={handleSearchSubmit} role="search">
            <label htmlFor="site-search" className="visually-hidden">Search products</label>
            <input
              id="site-search"
              type="text"
              placeholder="Search for coats, dresses, knitwear…"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn">Search</button>
          </form>
        </div>
      )}
    </header>
  )
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <line x1="13.6" y1="13.6" x2="18" y2="18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function OrdersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="14" height="12" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <line x1="3" y1="9" x2="17" y2="9" stroke="currentColor" strokeWidth="1.4" />
      <line x1="6.5" y1="3" x2="6.5" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="13.5" y1="3" x2="13.5" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5.5 7H14.5L14 17H6L5.5 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7.5 7V5.5C7.5 4.12 8.62 3 10 3C11.38 3 12.5 4.12 12.5 5.5V7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
