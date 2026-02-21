'use client';
import useStore from '@/store/useStore';
import styles from './CartPanel.module.css';

export default function CartPanel() {
  const { cart, isCartOpen, closeCart, updateQty, clearCart } = useStore();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert('🎉 Pesanan berhasil! Terima kasih telah berbelanja di PawHouse.');
    clearCart();
    closeCart();
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div className={styles.overlay} onClick={closeCart} />
      )}

      {/* Panel */}
      <div className={`${styles.panel} ${isCartOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h3 className={styles.title}>🛒 Keranjang Belanja</h3>
          <button className={styles.closeBtn} onClick={closeCart}>✕</button>
        </div>

        <div className={styles.items}>
          {cart.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🛍️</span>
              <p>Keranjangmu masih kosong</p>
              <p className={styles.emptyHint}>Yuk mulai belanja!</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImg}>{item.emoji}</div>
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemPrice}>
                    Rp {(item.price * item.qty).toLocaleString('id-ID')}
                  </div>
                </div>
                <div className={styles.qty}>
                  <button className={styles.qtyBtn} onClick={() => updateQty(item.id, -1)}>−</button>
                  <span className={styles.qtyNum}>{item.qty}</span>
                  <button className={styles.qtyBtn} onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.totalRow}>
            <span>Total</span>
            <span className={styles.totalPrice}>
              Rp {total.toLocaleString('id-ID')}
            </span>
          </div>
          <button className={styles.checkoutBtn} onClick={handleCheckout}>
            Checkout Sekarang →
          </button>
        </div>
      </div>
    </>
  );
}
