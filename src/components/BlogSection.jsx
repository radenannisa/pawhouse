/**
 * BLOG PAGE — Server-Side Rendering (SSR)
 *
 * Di Next.js App Router, Server Components di-render di server
 * pada setiap request — equivalent dengan getServerSideProps().
 * Data di sini di-fetch langsung dari API eksternal di server.
 */

import styles from './BlogSection.module.css';

// ─── Fetch data at request time (SSR) ─────────────────────────
async function fetchPosts() {
  try {
    // Menggunakan DummyJSON API sebagai sumber data eksternal
    const res = await fetch('https://dummyjson.com/posts?limit=3', {
      cache: 'no-store', // SSR: no cache, fresh data every request
    });
    if (!res.ok) throw new Error('Fetch failed');
    const data = await res.json();
    return data.posts;
  } catch {
    // Fallback data jika API tidak tersedia
    return [
      { id: 1, title: 'Cara Menjaga Kesehatan Gigi Anjing & Kucing', body: 'Kesehatan gigi hewan peliharaan sering diabaikan. Padahal, perawatan gigi yang baik dapat mencegah berbagai penyakit.', tags: ['kesehatan'], reactions: { likes: 142 } },
      { id: 2, title: 'Panduan Memilih Makanan Terbaik untuk Hewan Peliharaan', body: 'Nutrisi yang tepat adalah kunci umur panjang dan kualitas hidup hewan peliharaan Anda.', tags: ['nutrisi'], reactions: { likes: 98 } },
      { id: 3, title: 'Tips Memandikan Kucing Tanpa Drama & Cakaran', body: 'Memandikan kucing bisa menjadi pengalaman yang menyenangkan jika dilakukan dengan cara yang benar.', tags: ['grooming'], reactions: { likes: 201 } },
    ];
  }
}

const postEmojis = ['🦷', '🍗', '🛁'];
const postDates  = ['15 Feb 2026', '10 Feb 2026', '5 Feb 2026'];

export default async function BlogSection() {
  const posts = await fetchPosts(); // SSR: runs on server at request time

  return (
    <section id="blog" className={styles.section}>
      <div className="section-header">
        <h2 className="section-title">Tips &amp; <em>Artikel</em> Pet Care</h2>
      </div>

      <div className={styles.grid}>
        {posts.slice(0, 3).map((post, i) => (
          <article key={post.id} className={styles.card}>
            <div className={styles.cardImg}>{postEmojis[i] ?? '📝'}</div>
            <div className={styles.cardBody}>
              <span className={styles.tag}>{post.tags?.[0] ?? 'artikel'}</span>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.excerpt}>
                {post.body.length > 100 ? post.body.slice(0, 100) + '…' : post.body}
              </p>
              <div className={styles.meta}>
                {postDates[i]} · ❤️ {post.reactions?.likes ?? 0} suka
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
