import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <span className={styles.badge}>🐕 Premium Pet Care Store</span>
        <h1>
          Semua yang<br />
          <em>Hewan Peliharaan</em><br />
          Anda Butuhkan
        </h1>
        <p>
          Temukan produk terbaik untuk anjing, kucing, dan hewan peliharaan
          kesayanganmu. Kualitas premium, harga terjangkau.
        </p>
        <div className={styles.btns}>
          <a href="#products" className={styles.btnPrimary}>Belanja Sekarang</a>
          <a href="#blog" className={styles.btnOutline}>Pelajari Tips</a>
        </div>
      </div>

      <div className={styles.visual}>
        <div className={styles.imgWrap}>
          🐶
          <div className={styles.stats}>
            <div className={styles.stat}>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
