.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  min-height: 88vh;
}

.hero-image {
  position: relative;
  overflow: hidden;
  background: var(--color-paper-deep);
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-5) var(--space-5);
}

.hero-copy h1 {
  font-size: var(--step-5);
  font-style: italic;
}

.hero-sub {
  max-width: 38ch;
  color: var(--color-ink-soft);
  font-size: var(--step-0);
}

.hero-copy .btn {
  width: fit-content;
  margin-top: var(--space-2);
}

.section-heading {
  margin-bottom: var(--space-4);
}

.section-heading h2 {
  font-size: var(--step-3);
  margin-top: 0.3rem;
}

.category-strip {
  padding-block: var(--space-6) var(--space-5);
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--space-2);
}

.category-tile {
  position: relative;
  display: flex;
  align-items: flex-end;
  height: 220px;
  padding: var(--space-2);
  background: linear-gradient(180deg, transparent 50%, rgba(26,26,24,0.55) 100%), var(--color-moss);
  background-size: cover;
  background-position: center;
  color: var(--color-paper);
  font-size: var(--step-1);
  font-family: var(--font-display);
  transition: transform var(--transition);
  overflow: hidden;
}

.category-tile:nth-child(1) { background-image: linear-gradient(180deg, transparent 45%, rgba(26,26,24,0.65) 100%), url('https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80'); }
.category-tile:nth-child(2) { background-image: linear-gradient(180deg, transparent 45%, rgba(26,26,24,0.65) 100%), url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80'); }
.category-tile:nth-child(3) { background-image: linear-gradient(180deg, transparent 45%, rgba(26,26,24,0.65) 100%), url('https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80'); }
.category-tile:nth-child(4) { background-image: linear-gradient(180deg, transparent 45%, rgba(26,26,24,0.65) 100%), url('https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80'); }
.category-tile:nth-child(5) { background-image: linear-gradient(180deg, transparent 45%, rgba(26,26,24,0.65) 100%), url('https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&q=80'); }

.category-tile:hover {
  transform: translateY(-4px);
}

.new-arrivals {
  padding-block: var(--space-5);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-3) var(--space-2);
}

.section-cta {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

.brand-note {
  background: var(--color-paper-deep);
  margin-top: var(--space-6);
}

.brand-note-inner {
  max-width: 700px;
  text-align: center;
  padding-block: var(--space-6);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.brand-note-inner h2 {
  font-size: var(--step-3);
  font-style: italic;
}

.brand-note-inner p:last-child {
  color: var(--color-ink-soft);
  line-height: 1.8;
}

@media (max-width: 980px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-image {
    aspect-ratio: 4 / 3;
  }

  .hero-copy {
    padding: var(--space-4) var(--space-3);
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .hero-copy h1 {
    font-size: var(--step-4);
  }
}
