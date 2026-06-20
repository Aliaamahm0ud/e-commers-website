import { Link } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-image-wrap">
        <img src={product.image} alt="" loading="lazy" />
        {product.isNew && <span className="product-card-badge">New</span>}
      </div>
      <div className="product-card-info">
        <p className="product-card-name">{product.name}</p>
        <p className="product-card-meta">{product.color}</p>
        <p className="product-card-price">${product.price}</p>
      </div>
    </Link>
  )
}
