.product-card {
  display: block;
  color: inherit;
}

.product-card-image-wrap {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: var(--color-paper-deep);
  margin-bottom: var(--space-2);
}

.product-card-image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card:hover .product-card-image-wrap img {
  transform: scale(1.045);
}

.product-card-badge {
  position: absolute;
  top: 0.7rem;
  left: 0.7rem;
  background: var(--color-paper);
  color: var(--color-ink);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.3rem 0.6rem;
}

.product-card-name {
  font-size: var(--step-0);
  margin-bottom: 0.2rem;
}

.product-card-meta {
  font-size: var(--step--1);
  color: var(--color-ink-soft);
  margin-bottom: 0.3rem;
}

.product-card-price {
  font-size: var(--step--1);
  letter-spacing: 0.03em;
}
