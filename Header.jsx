.site-footer {
  background: var(--color-ink);
  color: var(--color-paper);
  margin-top: var(--space-6);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1.3fr;
  gap: var(--space-4);
  padding-block: var(--space-5);
}

.footer-wordmark {
  font-size: var(--step-2);
  letter-spacing: 0.06em;
  margin-bottom: var(--space-2);
}

.footer-tagline {
  color: #C9C6BC;
  max-width: 32ch;
  font-size: var(--step--1);
  line-height: 1.7;
}

.footer-heading {
  font-size: var(--step--1);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-gold);
  margin-bottom: var(--space-2);
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-col a {
  color: #D9D6CC;
  font-size: var(--step--1);
  transition: color var(--transition);
}

.footer-col a:hover {
  color: var(--color-paper);
}

.newsletter-form {
  display: flex;
  gap: 0.5rem;
}

.newsletter-form input {
  flex: 1;
  min-width: 0;
  padding: 0.7rem 0.9rem;
  background: transparent;
  border: 1px solid #4A4843;
  color: var(--color-paper);
  border-radius: var(--border-radius);
}

.newsletter-form input::placeholder {
  color: #8B8880;
}

.newsletter-btn {
  border-color: #4A4843;
  color: var(--color-paper);
  white-space: nowrap;
  padding-inline: 1.1rem;
}

.newsletter-btn:hover {
  background: var(--color-paper);
  color: var(--color-ink);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  padding-block: var(--space-3);
  border-top: 1px solid #34322D;
  font-size: var(--step--1);
  color: #8B8880;
}

@media (max-width: 880px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 0.4rem;
  }
}
