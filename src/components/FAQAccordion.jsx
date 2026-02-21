'use client';
import { useState } from 'react';
import styles from './FAQSection.module.css';

export default function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={styles.grid}>
      {faqs.map((faq, i) => (
        <div
          key={i}
          className={`${styles.item} ${openIndex === i ? styles.open : ''}`}
          onClick={() => setOpenIndex(openIndex === i ? null : i)}
        >
          <div className={styles.question}>
            <span>{faq.q}</span>
            <span className={styles.icon}>+</span>
          </div>
          <div className={styles.answer}>{faq.a}</div>
        </div>
      ))}
    </div>
  );
}
