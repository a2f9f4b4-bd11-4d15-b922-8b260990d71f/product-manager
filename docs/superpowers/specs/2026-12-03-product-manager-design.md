# Product Manager (ĐỀ 1) — Design

## Intent
Midterm practical submission (`GK-ĐỀ 1.docx`): a React app using function components + hooks
that manages a small product list. Graded on UI, component structure, and code quality, plus two
screenshots (page title visible; console log after the list changes). Goal is an MVP that meets
every stated requirement cleanly — nothing beyond it.

## Requirements (from the brief)
- Seed data: 3 products (Laptop/1500/Electronics, Phone/800/Electronics, Shirt/50/Clothing)
- Display list; search by name; filter by category
- Add product (Admin); delete product (Admin)
- Page title: `K24DTCN493-NguyenDanhThai`
- Log whenever the product list changes

## Non-goals
No persistence (localStorage/backend), no routing, no auth, no editing products, no UI library.

## Approaches
1. **Vite + React, state in a `useProducts` custom hook** — chosen. Simple, clear structure, shows hooks.
2. useReducer + Context — rejected: more code than 3 products justify.
3. Option 1 + localStorage — rejected: not required; reload muddies the "list changed" log.

## Design
- **Stack:** Vite + React (JavaScript), plain CSS. Node must be installed first.
- **Data:** `src/data/products.json` holds the seed array.
- **`useProducts` hook:** `useState(seed)`; `addProduct(p)` (id = max id + 1), `deleteProduct(id)`;
  `useEffect([products])` → `console.log('[Products changed]', products)` (fires on mount too, showing
  the initial list).
- **`App`:** sets `document.title` in a `useEffect`; holds `search`, `category`, `role` state;
  derives the filtered list (name contains search, case-insensitive; category or "All").
- **Components:** `Header` (title + `RoleToggle`), `SearchBar`, `CategoryFilter` (options derived
  from current products + "All"), `ProductForm` (name, price, category; validates non-empty name and
  price > 0; Admin only), `ProductList` → `ProductItem` (delete button Admin only), empty-state message.
- **Admin:** User/Admin toggle in the header; add form and delete buttons render only in Admin mode.
- Also set `<title>` in `index.html` so the title is right before JS loads.

## Left to the builder
Exact styling (clean card/table layout), folder naming under `src/components/`.

## Repo
Create a GitHub repo after the build, with the user's confirmation and a freshly issued token
(the one pasted in chat should be revoked).
