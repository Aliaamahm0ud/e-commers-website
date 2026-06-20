import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Cart.css'

const FREE_SHIPPING_THRESHOLD = 150
const SHIPPING_COST = 12

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart()

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + shipping
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal

  if (items.length === 0) {
    return (
      <div className="container cart-empty">
        <h1>Your bag is empty</h1>
        <p>Pieces you add will show up here.</p>
        <Link to="/shop" className="btn">Continue shopping</Link>
      </div>
    )
  }

  return (
    <div className="container cart-page">
      <h1>Your Bag</h1>

      {amountToFreeShipping > 0 && (
        <p className="shipping-note">
          Add ${amountToFreeShipping.toFixed(2)} more for complimentary shipping.
        </p>
      )}

      <div className="cart-layout">
        <ul className="cart-items">
          {items.map((item) => (
            <li key={`${item.id}-${item.size}`} className="cart-item">
              <Link to={`/product/${item.id}`} className="cart-item-image">
                <img src={item.image} alt="" />
              </Link>
              <div className="cart-item-details">
                <div className="cart-item-top">
                  <div>
                    <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                    <p className="cart-item-meta">{item.color} · Size {item.size}</p>
                  </div>
                  <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="cart-item-bottom">
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id, item.size)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn-block">Proceed to checkout</Link>
          <Link to="/shop" className="continue-shopping-link">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
