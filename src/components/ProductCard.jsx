'use client';
import { useState } from 'react';
import useStore from '@/store/useStore';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [added, setAdded] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const stars = '★'.repeat(Math.floor(product.rating));

  return (
    <div className={styles.card}>
      {product.badge && (
        <span className={styles.badge}>{product.badge}</span>
      )}

      <div className={styles.imgWrap}>
        <span className={styles.emoji}>{product.emoji}</span>
        <button
          className={`${styles.wishBtn} ${isWishlisted ? styles.wishlisted : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label="Wishlist"
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>

      <div className={styles.info}>
        <span className={styles.cat}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.rating}>
          <span className={styles.stars}>{stars}</span>
          <span>{product.rating} ({product.reviews})</span>
        </div>
        <div className={styles.footer}>
          <div>
            <span className={styles.price}>
              Rp {product.price.toLocaleString('id-ID')}
            </span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>
                Rp {product.oldPrice.toLocaleString('id-ID')}
              </span>
            )}
          </div>
          <button
            className={`${styles.addBtn} ${added ? styles.added : ''}`}
            onClick={handleAddToCart}
          >
            {added ? '✓ Ditambahkan' : '+ Keranjang'}
          </button>
        </div>
      </div>
    </div>
  );
}
