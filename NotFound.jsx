.checkout-page {
  padding-block: var(--space-4) var(--space-6);
}

.checkout-page h1 {
  font-size: var(--step-3);
  margin-bottom: var(--space-4);
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: var(--space-5);
  align-items: start;
}

.checkout-form fieldset {
  border: none;
  padding: 0;
  margin: 0 0 var(--space-4);
}

.checkout-form legend {
  font-family: var(--font-display);
  font-size: var(--step-1);
  margin-bottom: var(--space-2);
  padding: 0;
}

.field {
  margin-bottom: var(--space-2);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-size: var(--step--1);
  letter-spacing: 0.03em;
}

.field input,
.field select {
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--color-line);
  background: var(--color-white);
  border-radius: var(--border-radius);
}

.field input[aria-invalid="true"] {
  border-color: var(--color-error);
}

.field-error {
  color: var(--color-error);
  font-size: var(--step--1);
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
}

.payment-note {
  font-size: var(--step--1);
  color: var(--color-ink-soft);
  margin-bottom: var(--space-2);
  font-style: italic;
}

.checkout-summary {
  background: var(--color-paper-deep);
  padding: var(--space-3);
  position: sticky;
  top: 100px;
}

.checkout-summary h2 {
  font-size: var(--step-1);
  margin-bottom: var(--space-3);
}

.checkout-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-line);
}

.checkout-item {
  display: grid;
  grid-template-columns: 52px 1fr auto;
  gap: var(--space-2);
  align-items: center;
}

.checkout-item-image {
  position: relative;
  aspect-ratio: 3 / 4;
  background: var(--color-white);
  overflow: hidden;
}

.checkout-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.checkout-item-qty {
  position: absolute;
  top: -6px;
  right: -6px;
  background: var(--color-ink);
  color: var(--color-paper);
  font-size: 0.65rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkout-item-info p {
  font-size: var(--step--1);
}

.checkout-item-meta {
  color: var(--color-ink-soft);
}

.checkout-item-price {
  font-size: var(--step--1);
  white-space: nowrap;
}

.back-to-cart-link {
  display: block;
  text-align: center;
  margin-top: var(--space-2);
  font-size: var(--step--1);
  text-decoration: underline;
}

@media (max-width: 880px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }

  .checkout-summary {
    position: static;
    order: -1;
  }

  .field-row {
    grid-template-columns: 1fr;
  }
}
