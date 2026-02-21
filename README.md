# 🐾 PawHouse — Premium Pet Shop

Aplikasi web e-commerce pet shop yang dibangun dengan **Next.js 14** (App Router), mengimplementasikan tiga teknik rendering modern dan state management dengan Zustand.

---

## 🚀 Cara Menjalankan

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 3. Build untuk production

```bash
npm run build
npm start
```

---

## 🏗️ Teknik Rendering yang Diimplementasikan

### 1. Server-Side Rendering (SSR)
**File:** `src/components/BlogSection.jsx`

Bagian Blog menggunakan SSR — data di-fetch dari API eksternal ([dummyjson.com](https://dummyjson.com)) pada **setiap request** di server. Implementasi menggunakan Next.js App Router Server Component dengan `cache: 'no-store'`.

```js
// BlogSection.jsx (Server Component)
const res = await fetch('https://dummyjson.com/posts?limit=3', {
  cache: 'no-store', // SSR: fresh data every request
});
```

### 2. Client-Side Rendering (CSR)
**File:** `src/components/ProductsSection.jsx`, `ProductCard.jsx`, `CartPanel.jsx`

Bagian Produk dan Keranjang menggunakan CSR — di-render di browser menggunakan React hooks (`useState`, `useMemo`). Data difilter dan di-sort secara dinamis di client.

```js
'use client'; // CSR directive
import { useState, useMemo } from 'react';
```

### 3. Static Site Generation (SSG)
**File:** `src/components/FAQSection.jsx`

Bagian FAQ menggunakan SSG — konten di-generate saat build time dari data statis. Equivalent dengan `getStaticProps()` di Pages Router.

---

## 📦 State Management

Menggunakan **Zustand** sebagai global state manager (lebih advanced dari useState biasa).

**File:** `src/store/useStore.js`

State yang dikelola:
- `cart` — daftar produk di keranjang
- `wishlist` — daftar produk yang di-wishlist
- `activeFilter` — filter kategori aktif
- `sortBy` — metode pengurutan produk
- `isCartOpen` — status panel keranjang

```js
// Contoh penggunaan di component
const { cart, addToCart, toggleWishlist } = useStore();
```

---

## 🎨 Fitur Tambahan

| Fitur | Deskripsi |
|-------|-----------|
| Responsive Design | Mobile-friendly di semua ukuran layar |
| Loading State | Skeleton loading saat produk dimuat |
| Toast Notification | Feedback saat tambah/wishlist produk |
| Error Handling | Fallback data jika API eksternal gagal |
| Memoization | `useMemo` untuk optimasi filter produk |
| CSS Modules | Scoped styling, tidak ada konflik class |
| Animasi | CSS animations dan micro-interactions |

---

## 🗂️ Struktur Proyek

```
pawhouse/
├── src/
│   ├── app/
│   │   ├── layout.js        # Root layout + Google Fonts
│   │   ├── page.js          # Main page (SSR + SSG + CSR)
│   │   └── globals.css      # Global CSS variables
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation (CSR)
│   │   ├── Hero.jsx         # Hero section (Server)
│   │   ├── ProductsSection.jsx  # Products + filter (CSR)
│   │   ├── ProductCard.jsx  # Product card (CSR)
│   │   ├── BlogSection.jsx  # Blog posts (SSR)
│   │   ├── FAQSection.jsx   # FAQ (SSG)
│   │   ├── FAQAccordion.jsx # Accordion (CSR)
│   │   ├── CartPanel.jsx    # Cart drawer (CSR)
│   │   └── Toast.jsx        # Notifications (CSR)
│   ├── store/
│   │   └── useStore.js      # Zustand global store
│   └── data/
│       └── products.js      # Static product data
├── package.json
├── next.config.js
└── README.md
```

---

## 🌐 API Eksternal

- **dummyjson.com** — Digunakan untuk data blog posts (SSR)
  - Endpoint: `GET https://dummyjson.com/posts?limit=3`

---

## 🎓 Tugas

**Mata Kuliah:** Pengembangan Aplikasi Berbasis Platform  
**Topik:** Implementasi Teknik Pengembangan pada Platform Web  
**Framework:** Next.js 14 (App Router)
