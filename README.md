# LUNARA — Fashion Store (Frontend)

A complete React storefront front-end built with Vite. Editorial, fashion-house visual identity with a full shopping flow: browse, filter/search, product detail, cart, checkout, and order history.

## Tech stack
- React 18 + React Router v6
- Vite (build tool/dev server)
- Plain CSS with design tokens (no UI framework dependency)
- State managed via React Context (Cart + Orders)

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

The production-ready static files will be in the `dist/` folder — upload that folder's contents to any static host (Netlify, Vercel, S3, etc.).

## Project structure

```
src/
  components/    Header, Footer, Layout, ProductCard (shared UI)
  context/       CartContext, OrdersContext (global state)
  data/          products.js — mock product catalog (swap for an API later)
  pages/         Home, Shop, ProductDetail, Cart, Checkout,
                 OrderConfirmation, MyOrders, NotFound
  styles/        index.css — global design tokens (colors, type, spacing)
```

## Pages included
- **Home** — hero, category links, new arrivals, brand statement
- **Shop** — full catalog with category filter, price filter, sort, and search
- **Product Detail** — gallery, size/quantity selection, related products
- **Cart** — line-item editing, free-shipping threshold messaging
- **Checkout** — shipping + payment form with inline validation
- **Order Confirmation** — order summary after checkout
- **My Orders** — order history for the current browser session

## Notes for the developer continuing this project
- Product data lives in `src/data/products.js`. Replace `products` and `categories`
  with calls to a real backend/CMS when one is available.
- Checkout is a UI-only simulation: no real payment gateway is wired up. The
  card fields are validated for format only (not charged). Connect a real
  processor (Stripe, Paymob, etc.) before going live.
- Cart and order data persist in `sessionStorage`, so they survive a page
  refresh but clear when the browser tab closes. Swap in a real backend +
  auth for persistent accounts and order history.
- All images currently come from Unsplash placeholder URLs — replace with
  real product photography before launch.
