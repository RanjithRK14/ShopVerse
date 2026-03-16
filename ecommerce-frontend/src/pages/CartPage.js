import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <div className="page-header"><div className="container"><h1>Shopping Cart</h1><p>0 items</p></div></div>
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some products to get started!</p>
            <Link to="/products" className="btn btn-primary btn-lg">
              <ShoppingBag size={18} /> Shop Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="container"><h1>Shopping Cart</h1><p>{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p></div>
      </div>

      <div className="container" style={{ paddingBottom: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' }}>
          <div className="card" style={{ overflow: 'hidden' }}>
            {items.map(item => (
              <div key={item.id} className="cart-item">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                ) : (
                  <div style={{ width: 80, height: 80, background: '#f0f0f0', borderRadius: 8, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '1.5rem' }}>📦</div>
                )}

                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">₹{Number(item.price).toFixed(2)} each</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent)', marginTop: '2px' }}>{item.category}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', flexShrink: 0 }}>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>₹{(item.price * item.quantity).toFixed(2)}</div>
                  <button className="btn-icon danger" onClick={() => removeItem(item.id)}><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-box">
            <h3 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '20px', fontSize: '1.2rem' }}>Order Summary</h3>
            {items.map(item => (
              <div key={item.id} className="summary-row">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-row">
              <span>Shipping</span><span style={{ color: 'var(--success)', fontWeight: 600 }}>FREE</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span style={{ color: 'var(--accent)' }}>₹{totalPrice.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-lg w-full" style={{ marginTop: '20px', justifyContent: 'center' }}>
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="btn btn-outline w-full" style={{ marginTop: '12px', justifyContent: 'center' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
