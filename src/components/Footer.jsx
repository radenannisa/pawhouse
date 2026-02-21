import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <div className={styles.brand}>🐾 Paw<span>House</span></div>
          <p className={styles.desc}>
            Toko pet shop online terpercaya dengan koleksi produk premium untuk anjing,
            kucing, kelinci, dan hewan peliharaan lainnya.
          </p>
        </div>
        <div className={styles.col}>
          <h4>Produk</h4>
          <ul>
            <li><a href="#">Makanan &amp; Snack</a></li>
            <li><a href="#">Mainan</a></li>
            <li><a href="#">Grooming</a></li>
            <li><a href="#">Kandang &amp; Tempat Tidur</a></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Layanan</h4>
          <ul>
            <li><a href="#">Pengiriman</a></li>
            <li><a href="#">Return &amp; Refund</a></li>
            <li><a href="#">Konsultasi</a></li>
            <li><a href="#">Langganan</a></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Perusahaan</h4>
          <ul>
            <li><a href="#">Tentang Kami</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Karir</a></li>
            <li><a href="#">Kontak</a></li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 PawHouse. Semua hak dilindungi.</span>
      </div>
    </footer>
  );
}
