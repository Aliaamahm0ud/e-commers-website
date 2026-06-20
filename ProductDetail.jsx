.orders-page {
  padding-block: var(--space-4) var(--space-6);
}

.orders-page h1,
.orders-empty h1 {
  font-size: var(--step-3);
}

.orders-sub {
  color: var(--color-ink-soft);
  font-size: var(--step--1);
  margin-bottom: var(--space-4);
}

.orders-empty {
  text-align: center;
  padding-block: var(--space-6);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.orders-empty p {
  color: var(--color-ink-soft);
  margin-bottom: var(--space-2);
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.order-card {
  border: 1px solid var(--color-line);
  padding: var(--space-3);
}

.order-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-line);
}

.order-id {
  font-weight: 700;
  letter-spacing: 0.03em;
}

.order-date {
  font-size: var(--step--1);
  color: var(--color-ink-soft);
  margin-top: 0.2rem;
}

.order-status {
  background: var(--color-moss);
  color: var(--color-paper);
  font-size: var(--step--1);
  padding: 0.3rem 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  height: fit-content;
}

.order-card-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.order-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.order-item img {
  width: 48px;
  height: 60px;
  object-fit: cover;
  background: var(--color-paper-deep);
}

.order-item p {
  font-size: var(--step--1);
}

.order-item-meta {
  color: var(--color-ink-soft);
}

.order-card-footer {
  display: flex;
  justify-content: space-between;
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-line);
  font-size: var(--step-0);
}

.order-total {
  font-weight: 700;
}
