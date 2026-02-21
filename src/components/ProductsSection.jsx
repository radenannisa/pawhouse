'use client';
import { useState, useMemo } from 'react';
import { petProducts, categories } from '@/data/products';
import ProductCard from './ProductCard';
import useStore from '@/store/useStore';
import styles from './ProductsSection.module.css';

export default function ProductsSection() {
  const { activeFilter, setActiveFilter, sortBy, setSortBy } = useStore();
  const [activeCategory, setActiveCategory] = useState('all');

  // ─── Derived state: filtered + sorted ─────────────────────
  const displayedProducts = useMemo(() => {
    let list = activeFilter === 'all'
      ? petProducts
      : petProducts.filter((p) => p.category === activeFilter);

    if (sortBy === 'price-low')  list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating')     list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeFilter, sortBy]);

  const filters = ['all', 'makanan', 'mainan', 'grooming', 'aksesori'];

  return (
    <section id="products" className={styles.section}>
      {/* Section header */}
      <div className="section-header">
        <h2 className="section-title">Produk <em>Unggulan</em></h2>
      </div>

      {/* Category chips */}
      <div className={styles.catGrid}>
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`${styles.catCard} ${activeCategory === cat.id ? styles.active : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span className={styles.catEmoji}>{cat.emoji}</span>
            <div className={styles.catName}>{cat.name}</div>
            <div className={styles.catCount}>{cat.count} produk</div>
          </div>
        ))}
      </div>

      {/* Filter + sort bar */}
      <div className={styles.filterBar}>
        <div className={styles.pills}>
          {filters.map((f) => (
            <button
              key={f}
              className={`${styles.pill} ${activeFilter === f ? styles.pillActive : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f === 'all' ? 'Semua' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <select
          className={styles.sortSelect}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Urutkan: Default</option>
          <option value="price-low">Harga: Terendah</option>
          <option value="price-high">Harga: Tertinggi</option>
          <option value="rating">Rating Terbaik</option>
        </select>
      </div>

      {/* Products grid */}
      <div className={styles.grid}>
        {displayedProducts.length > 0 ? (
          displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <p>Tidak ada produk ditemukan</p>
          </div>
        )}
      </div>

      {/* State debug panel */}
      <StateDebugPanel />
    </section>
  );
}

function StateDebugPanel() {
  const { cart, wishlist, activeFilter, sortBy } = useStore();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  
}
