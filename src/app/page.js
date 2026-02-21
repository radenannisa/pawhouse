/**
 * PawHouse — Main Page
 *
 * Rendering Techniques:
 * ┌─────────────────────────────────────────────────────────┐
 * │  Hero        → Server Component (rendered at build)     │
 * │  Navbar      → Client Component ('use client')          │
 * │  Products    → Client Component (CSR with useState)     │
 * │  Blog        → Server Component + fetch no-store (SSR)  │
 * │  FAQ         → Server Component (SSG, static build)     │
 * │  Cart        → Client Component (Zustand state)         │
 * └─────────────────────────────────────────────────────────┘
 */

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import BlogSection from '@/components/BlogSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import CartPanel from '@/components/CartPanel';

// Rendering notice banner (server component)
function RenderingBanner() {
  return (
    <div style={{
      background: '#3D2610',
      color: '#FAF6F0',
      padding: '10px 60px',
      display: 'flex',
      gap: '12px',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.82rem',
      flexWrap: 'wrap',
    }}>
      <span>🔧 Teknik Rendering:</span>
      {['SSR — Blog (Server-Side)', 'CSR — Produk & Cart (Client-Side)', 'SSG — FAQ (Static)'].map((tag) => (
        <span key={tag} style={{
          background: 'rgba(255,255,255,0.15)',
          padding: '3px 10px', borderRadius: '20px',
          fontSize: '0.75rem', fontWeight: 500,
        }}>
          {tag}
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <RenderingBanner />
      <main>
        <Hero />
        <ProductsSection />
        <BlogSection />
        <FAQSection />
      </main>
      <Footer />
      <CartPanel />
    </>
  );
}
