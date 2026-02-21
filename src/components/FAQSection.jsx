/**
 * FAQ PAGE — Static Site Generation (SSG)
 *
 * Data di-generate saat build time (bukan saat request).
 * Dalam Next.js App Router, Server Components dengan fetch yang menggunakan
 * cache: 'force-cache' (default) akan di-cache dan di-generate secara statis.
 * Equivalent dengan getStaticProps() di Pages Router.
 */

import { faqs } from '@/data/products';
import FAQAccordion from './FAQAccordion';
import styles from './FAQSection.module.css';

// Di Next.js App Router, ini adalah static generation (SSG) —
// di-build saat deployment, disajikan dari CDN
export default function FAQSection() {
  return (
    <section id="faq" className={styles.section}>
      <div className="section-header">
        <h2 className="section-title">Pertanyaan yang <em>Sering</em> Anda tanyakan</h2>
      </div>

      <FAQAccordion faqs={faqs} />
    </section>
  );
}
