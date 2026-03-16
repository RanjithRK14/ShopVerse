import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Shield, Truck, Star } from 'lucide-react';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getAll()
      .then(res => setProducts(res.data.slice(0, 8)))
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Discover Your <span className="highlight">Perfect</span><br />Shopping Experience</h1>
          <p>Explore thousands of products across every category, with fast delivery and exceptional quality.</p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/products" className="btn btn-primary btn-lg">
              <ShoppingBag size={18} /> Shop Now <ArrowRight size={16} />
            </Link>
            <Link to="/orders" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>
              Track Orders
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span className="number">10K+</span><span className="label">Products</span></div>
            <div className="hero-stat"><span className="number">50K+</span><span className="label">Customers</span></div>
            <div className="hero-stat"><span className="number">4.9★</span><span className="label">Rating</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '48px 0', background: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
            {[
              { icon: <Truck size={28} />, title: 'Free Shipping', desc: 'On all orders over ₹50' },
              { icon: <Shield size={28} />, title: 'Secure Payments', desc: '100% protected transactions' },
              { icon: <Star size={28} />, title: 'Top Quality', desc: 'Curated premium products' },
              { icon: <ShoppingBag size={28} />, title: 'Easy Returns', desc: '30-day hassle-free returns' },
            ].map(f => (
              <div key={f.title}>
                <div style={{ color: 'var(--accent)', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>{f.icon}</div>
                <h4 style={{ fontWeight: 700, marginBottom: '4px' }}>{f.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '56px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', marginBottom: '4px' }}>Featured Products</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Handpicked for you</p>
            </div>
            <Link to="/products" className="btn btn-outline">
              View All <ArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-container"><div className="spinner" /></div>
          ) : (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
