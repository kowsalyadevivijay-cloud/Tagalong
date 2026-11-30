# 🏷️ Tagalong

### ✨ Pick it. Tag it. Bag it. 🛍️

A small online store built with **React**, **React Router** and **Tailwind CSS** ⚛️
Products come from the [Fake Store API](https://fakestoreapi.com/) 🌐. Every product looks like a **hang tag** 🏷️ and the cart looks like a **shop receipt** 🧾.

🚀 **Live demo:** _add your Netlify link here_
💻 **Source code:** _add your GitHub link here_

---

## 🧭 Pages and routes

| Route | Page | What it does |
| --- | --- | --- |
| `/` | 🏠 Shop | Product grid with search, category filter and sorting |
| `/product/:id` | 🔍 Product | Full details, quantity control and related products |
| `/cart` | 🛒 Cart | Items, quantities, totals, 10% discount and checkout |
| anything else | 🙈 Not found | Friendly 404 with a link back to the shop |

🔗 Search, category and sort are saved in the URL (`/?category=jewelery&sort=price-asc`), so the Back button keeps your filters.

---

## 🌟 Features

### 🛍️ Shopping
- 📦 Products fetched from `GET /products`, shown with image, title, rating, description and price
- 📱 Responsive grid: 2 columns on phones, up to 6 on wide screens
- 🔄 One button on every product: **Add to Cart** becomes **Remove from Cart** once the item is in the cart
- 🔎 Search, category filter and sorting (price, rating)
- 💾 Cart is saved in `localStorage`, so it survives a refresh

### 🛒 Cart
- 🧾 Name, price, quantity, item total and a **Remove from Cart** button for each item
- ➕➖ Quantity buttons (1 to 10 per product)
- 💰 Cart total updates as quantities change
- 🎁 **10% discount** gives the final price
- 🧾 **Place order** shows a stamped receipt (practice only, nothing is charged)

### 🎉 Fun interactions
- 🚀 Add to Cart sends a small tag flying into the cart
- ✨ Sparkle burst and a random friendly message on every add
- 🔢 Prices count up or down when they change
- 👋 Removed cart items slide out
- 🎊 Placing an order drops confetti
- 🎴 Product cards tilt towards your mouse
- 💬 The hero search box suggests new words
- 🎬 The animated logo starts from its first frame on every refresh, and plays again when you click it
- ⌨️ Press `/` anywhere to jump to the search box
- 🧵 Quick Add tags hang from strings in the hero


## 🧮 How the discount works

```
subtotal = sum of (price × quantity)
discount = subtotal × 10%
total    = subtotal − discount
```

🧠 The totals are calculated in `src/context/CartProvider.jsx` (in cents, so the decimals always add up).

---

## 🗂️ Project structure

```
src/
├── components/   Header, Footer, Layout, ProductCard, Receipt, LogoGif, ...
├── context/      CartContext and CartProvider (cart state)
├── hooks/        useCart
├── pages/        Home, ProductDetail, Cart, NotFound
├── data/         fallbackProducts.js (backup list if the API is down)
├── services/     api.js (Fake Store API calls)
├── assets/       logo.gif (animated logo in the header)
├── utils/        formatPrice, titleCase, flyToCart, celebrate
├── App.jsx       routes
└── main.jsx      entry point (BrowserRouter + CartProvider)
```

🧩 The cart lives in one context, so the header badge, the product buttons and the cart page always show the same data.

---

## 🏃 Run it locally

```bash
npm install
npm run dev
```

🌍 Open http://localhost:5173
🛠️ Other commands: `npm run build` (production build into `dist`) and `npm run lint`.

---

## ☁️ Deploy on Netlify

1. 📤 Push the project to GitHub.
2. 🔌 In Netlify choose **Add new site → Import an existing project** and pick the repo.
3. ⚙️ Build command `npm run build`, publish directory `dist`.

🔁 `public/_redirects` sends every path to `index.html`, so refreshing `/cart` or `/product/3` works instead of showing a 404.

---

## 🧰 Tech stack

⚛️ React · 🧭 React Router · 🎨 Tailwind CSS · 📜 JavaScript · ⚡ Vite · 🍞 react-hot-toast
