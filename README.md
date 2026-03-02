# CatMart Storefront - SBA 320H React Web Application

A portfolio-ready Amazon-style shopping app for cat food products.

## Live Site
- Add deployed link here: `https://your-netlify-or-heroku-link`

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES Modules)
- React
- Redux Toolkit + React Redux
- React Router
- Fetch API (AJAX)
- localStorage
- Vite

## Approach Taken
I designed the app as a small e-commerce experience with clear user flows:
1. Browse products in a grid (Shop page).
2. Select size (XS, S, M, ML, L, XL).
3. Add items to cart.
4. Update quantity or delete from cart.
5. View total and clear cart.

For assignment API requirements, I added an external data page that requests live data from `catfact.ninja` using AJAX and renders it into the DOM.

State architecture:
- `cartSlice` handles all cart operations.
- `catFactsSlice` handles async API request states (`idle/loading/succeeded/failed`).
- Cart state persists via localStorage (bonus feature).

## Features
- Redux Toolkit state management
- Add to cart
- Delete from cart
- Quantity updates
- Product size selection (XS, S, M, ML, L, XL)
- Sticky navigation (bonus UI module)
- Cat fact carousel (bonus UI module)
- External API fetch (AJAX)
- localStorage persistence (bonus)

## Usage Instructions
```bash
npm install
npm run dev
```
Open the local URL shown in terminal.

## Build / Deploy
```bash
npm run build
```
Deploy `dist/` to Netlify or your preferred host.

For GitHub Pages-style `docs` output:
```bash
npm run build:docs
```
This copies `dist` into `docs/app`.

## Unsolved Problems / Future Improvements
- Add product search and sorting.
- Add checkout form and order confirmation flow.
- Replace hardcoded catalog with a real product API.
- Add component and reducer tests.
