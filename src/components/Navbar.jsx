'use client';
import { useEffect, useState } from 'react';
import useStore from '@/store/useStore';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { toggleCart, cart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a className={styles.logo} href="#">
        <span className={styles.paw}>🐾</span>
        Paw<span className={styles.accent}>House</span>
      </a>

      <ul className={styles.links}>
        <li><button onClick={() => scrollTo('products')}>Produk</button></li>
        <li><button onClick={() => scrollTo('blog')}>Blog</button></li>
        <li><button onClick={() => scrollTo('faq')}>FAQ</button></li>
        <li><button onClick={() => scrollTo('footer')}>Tentang</button></li>
      </ul>

      <div className={styles.actions}>
        <button className={styles.cartBtn} onClick={toggleCart}>
          🛒 Keranjang
          {cartCount > 0 && (
            <span className={styles.badge}>{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
}
