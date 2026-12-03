# Product Manager (ĐỀ 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A React (function components + hooks) app that lists, searches, filters, adds and deletes products, with an Admin mode, a fixed page title, and a console log on every list change.

**Architecture:** Vite + React SPA. All product state lives in a `useProducts` custom hook; filtering is a pure function; `App` owns UI state (search, category, role) and passes props down to small presentational components.

**Tech Stack:** Node (LTS), Vite 6, React, plain CSS; Vitest + @testing-library/react + jsdom for tests.

**Spec:** `docs/superpowers/specs/2026-12-03-product-manager-design.md`

## Global Constraints

- Page title exactly: `K24DTCN493-NguyenDanhThai` (in `index.html` `<title>` AND via `document.title` in `App`)
- Function components + hooks only; no class components
- No UI library, no router, no persistence (no localStorage/backend)
- Seed data exactly: `{id:1,name:"Laptop",price:1500,category:"Electronics"}`, `{id:2,name:"Phone",price:800,category:"Electronics"}`, `{id:3,name:"Shirt",price:50,category:"Clothing"}`
- Log format: `console.log('[Products changed]', products)` on every change of the list (including initial mount)
- Add form + delete buttons render only when role is `'admin'`; default role `'user'`
- `GK-ĐỀ 1.docx` must not be committed (add to `.gitignore`)

## Review Focus

1. Category selected, then the last product in that category is deleted → filter should fall back to "All", not show an empty list with a stale option. (Test in Task 5.)
2. Price typed into the form arrives as a string → stored as a `Number`, so `1500` and `"1500"` don't mix. (Test in Task 4.)
3. Search with different case / surrounding spaces (`"  lap "`) → still matches "Laptop". (Test in Task 2.)
4. Adding a product with a new category (e.g. "Books") → it appears in the category dropdown. (Test in Task 5.)
5. Deleting every product then adding one → new id is 1, no `-Infinity`/`NaN` ids. (Test in Task 2.)

---

### Task 1: Scaffold project, test setup, git

**Prerequisite (user):** install Node, e.g. `sudo pacman -S nodejs npm`. Verify `node -v` prints v20+.

**Files:**
- Create (via create-vite): `package.json`, `index.html`, `vite.config.js`, `src/main.jsx`, `src/App.jsx`, etc.
- Create: `src/setupTests.js`, `.gitignore` entry
- Modify: `index.html` (`<title>`), `vite.config.js` (test block), `package.json` (`test` script)

**Interfaces:**
- Produces: `npm test` runs Vitest once (`vitest run`) with jsdom + jest-dom matchers.

- [ ] **Step 1:** Scaffold into the scratch area and move into the repo root (root isn't empty): `npm create vite@6 app-tmp -- --template react`, then move all of `app-tmp/`'s contents (including dotfiles) into `/home/karpy/Lab/m4` and delete `app-tmp`. Run `npm install`.
- [ ] **Step 2:** `npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`. Add to `vite.config.js`: `test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' }`. `src/setupTests.js` imports `@testing-library/jest-dom/vitest`. Add `"test": "vitest run"` to `package.json`.
- [ ] **Step 3:** Set `<title>K24DTCN493-NguyenDanhThai</title>` in `index.html`. Delete the Vite demo content (`src/assets/react.svg`, `public/vite.svg` reference, counter in `App.jsx` → `App` returns `<h1>Product Manager</h1>` for now). Append `GK-ĐỀ 1.docx` to `.gitignore`.
- [ ] **Step 4: Verify** — `npm test` exits "No test files found" (exit code 1 is acceptable here) without config errors; `npm run build` succeeds; `grep K24DTCN493-NguyenDanhThai index.html` matches.
- [ ] **Step 5: Commit** — `git init`, `git add -A`, `git commit -m "chore: scaffold Vite React app with Vitest"`. Confirm `git status` doesn't list the `.docx`.

---

### Task 2: Data, `useProducts` hook, `filterProducts`

**Files:**
- Create: `src/data/products.json`, `src/hooks/useProducts.js`, `src/utils/filterProducts.js`
- Test: `src/hooks/useProducts.test.js`, `src/utils/filterProducts.test.js`

**Interfaces:**
- Produces:
  - `useProducts() -> { products: Product[], addProduct(p: {name, price, category}): void, deleteProduct(id: number): void }` where `Product = {id: number, name: string, price: number, category: string}`
  - `filterProducts(products: Product[], search: string, category: string) -> Product[]` — `category === 'All'` means no category filter
  - `getCategories(products: Product[]) -> string[]` — unique categories in first-seen order (also in `filterProducts.js`)

- [ ] **Step 1: Write failing tests**

`useProducts.test.js` (use `renderHook`, `act`; spy `vi.spyOn(console, 'log')`):
- `starts with the 3 seed products` → `products.length === 3`, `products[0]` equals Laptop seed object
- `addProduct assigns next id and numeric price` → `addProduct({name:'Book', price:'20', category:'Books'})` → last item `toEqual({id:4, name:'Book', price:20, category:'Books'})`
- `deleteProduct removes by id` → `deleteProduct(2)` → ids `[1,3]`
- `id is 1 after deleting everything` → delete 1,2,3, add one → its `id === 1`
- `logs on mount and on every change` → after mount, `console.log` called with `'[Products changed]'` and an array of length 3; after `deleteProduct(1)`, called with array of length 2

`filterProducts.test.js`:
- `search is case-insensitive and trimmed` → `filterProducts(seed, '  lap ', 'All')` → `['Laptop']`
- `category filter` → `filterProducts(seed, '', 'Clothing')` → `['Shirt']`
- `search + category combine` → `filterProducts(seed, 'p', 'Electronics')` → `['Laptop','Phone']`; `filterProducts(seed, 'phone', 'Clothing')` → `[]`
- `getCategories` → `['Electronics','Clothing']`

- [ ] **Step 2:** `npm test` → FAIL (modules not found).
- [ ] **Step 3:** Implement. `products.json` = seed array. Hook: `useState(seed)`; ids via `Math.max(0, ...ids) + 1`; `price: Number(p.price)`; `useEffect(() => console.log('[Products changed]', products), [products])`.
- [ ] **Step 4:** `npm test` → all PASS.
- [ ] **Step 5: Commit** — `git add src && git commit -m "feat: add products hook and filter utils"`.

---

### Task 3: Presentational components — Header/RoleToggle, SearchBar, CategoryFilter, ProductList/ProductItem

**Files:**
- Create: `src/components/Header.jsx`, `RoleToggle.jsx`, `SearchBar.jsx`, `CategoryFilter.jsx`, `ProductList.jsx`, `ProductItem.jsx` (all in `src/components/`)
- Test: `src/components/components.test.jsx`

**Interfaces:**
- Produces (props):
  - `Header({ role, onRoleChange })` — renders `<h1>Product Manager</h1>` + `RoleToggle`
  - `RoleToggle({ role: 'user'|'admin', onChange(role) })` — two buttons "User" / "Admin", active one has `aria-pressed="true"`
  - `SearchBar({ value, onChange(string) })` — input with `placeholder="Search by name..."`
  - `CategoryFilter({ categories: string[], value, onChange(string) })` — `<select aria-label="Category">` with "All" first
  - `ProductList({ products, isAdmin, onDelete(id) })` — renders `ProductItem` per product; "No products found" when empty
  - `ProductItem({ product, isAdmin, onDelete })` — name, category, price formatted `$1,500`; "Delete" button only if `isAdmin`

- [ ] **Step 1: Write failing tests**
- `RoleToggle calls onChange('admin')` on clicking "Admin"
- `SearchBar calls onChange with typed text`
- `CategoryFilter lists All + categories` → option texts `['All','Electronics','Clothing']`
- `ProductList shows empty message` with `products=[]`
- `ProductItem hides Delete for user, shows for admin; clicking calls onDelete(1)`
- `ProductItem formats price` → text `$1,500` present
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement components (price via `toLocaleString('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0})`).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** — `"feat: add list, search, filter and role components"`.

---

### Task 4: ProductForm

**Files:**
- Create: `src/components/ProductForm.jsx`
- Test: `src/components/ProductForm.test.jsx`

**Interfaces:**
- Produces: `ProductForm({ onAdd({name: string, price: number, category: string}) })` — inputs labelled "Name", "Price" (`type="number"`), "Category"; submit button "Add product"; error text shown in an element with `role="alert"`.

- [ ] **Step 1: Write failing tests**
- `submits trimmed values with numeric price` → type " Book ", "20", "Books", submit → `onAdd` called with `{name:'Book', price:20, category:'Books'}`; inputs cleared afterwards
- `rejects empty name` → alert `Name is required`, `onAdd` not called
- `rejects price <= 0 or empty` → price "0" → alert `Price must be greater than 0`
- `rejects empty category` → alert `Category is required`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement with controlled `useState` fields; `e.preventDefault()`; validate in order name → price → category.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** — `"feat: add product form with validation"`.

---

### Task 5: Wire up App, title, styling

**Files:**
- Modify: `src/App.jsx`, `src/App.css`, `src/index.css`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: everything from Tasks 2–4.

- [ ] **Step 1: Write failing tests** (render `<App />`, use `user-event`)
- `sets document.title` → `document.title === 'K24DTCN493-NguyenDanhThai'`
- `user mode hides admin controls` → no "Add product" button, no "Delete" buttons
- `search filters list` → type "shirt" → only Shirt visible
- `admin can add product with new category` → click Admin, add Book/20/Books → "Book" visible and "Books" is an option in Category select
- `stale category resets to All` → Admin, select "Clothing", delete Shirt → select value is `All` and Laptop + Phone visible
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `App`: state `search`, `category` (default `'All'`), `role` (default `'user'`); `useEffect(() => { document.title = 'K24DTCN493-NguyenDanhThai' }, [])`; `categories = getCategories(products)`; `useEffect` resetting `category` to `'All'` when it's not `'All'` and not in `categories`; render `Header`, toolbar (`SearchBar` + `CategoryFilter`), `ProductForm` if admin, `ProductList` with `filterProducts(...)`. Clean CSS: centered container (max-width ~800px), card-style list rows, styled toolbar and form, visible active state on role toggle.
- [ ] **Step 4:** `npm test` → all PASS; `npm run build` succeeds.
- [ ] **Step 5: Commit** — `"feat: wire up product manager app"`.

---

### Task 6: Manual check, screenshots, GitHub repo

- [ ] **Step 1:** `npm run dev`, open the URL. Check: tab title reads `K24DTCN493-NguyenDanhThai`; DevTools console shows `[Products changed]` with 3 items on load.
- [ ] **Step 2:** User takes screenshot 1 (UI with title visible). Switch to Admin, add a product and delete one; user takes screenshot 2 (console logs after changes).
- [ ] **Step 3:** Ask the user for confirmation, repo name, and public/private, plus a **newly issued** token (the one pasted in chat must be revoked). Create the repo via GitHub API (`curl` with token from an env var, not written to disk), add remote, push `main`. Do not commit the token or the `.docx`.
