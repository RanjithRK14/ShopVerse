import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customerName: '', customerEmail: '', shippingAddress: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  if (items.length === 0 && !success) {
    return (
      <div>
        <div className="page-header"><div className="container"><h1>Checkout</h1></div></div>
        <div className="container"><div className="empty-state"><div className="empty-icon">🛒</div><h3>Cart is empty</h3><Link to="/products" className="btn btn-primary">Shop Now</Link></div></div>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Name is required';
    if (!form.customerEmail.trim() || !/\S+@\S+\.\S+/.test(form.customerEmail)) e.customerEmail = 'Valid email is required';
    if (!form.shippingAddress.trim()) e.shippingAddress = 'Shipping address is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(err => ({ ...err, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const orderData = {
        ...form,
        items: items.map(i => ({ productId: i.id, quantity: i.quantity })),
      };
      const res = await orderAPI.create(orderData);
      setSuccess(res.data);
      clearCart();
      toast.success('Order placed successfully! 🎉');
    } catch (err) {
      toast.error(err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div>
        <div className="page-header"><div className="container"><h1>Order Confirmed</h1></div></div>
        <div className="container" style={{ maxWidth: 560, paddingBottom: 48 }}>
          <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
            <CheckCircle size={64} style={{ color: 'var(--success)', margin: '0 auto 20px' }} />
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', marginBottom: '8px' }}>Thank You!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Your order #{success.id} has been placed and is being processed.</p>
            <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '16px', marginBottom: '24px', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Order ID</span>
                <span style={{ fontWeight: 700 }}>#{success.id}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Customer</span>
                <span style={{ fontWeight: 600 }}>{success.customerName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Total</span>
                <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '1.1rem' }}>₹{Number(success.totalAmount).toFixed(2)}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/orders" className="btn btn-primary">View My Orders</Link>
              <Link to="/products" className="btn btn-outline">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <button className="btn btn-outline btn-sm" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', marginBottom: '16px' }} onClick={() => navigate('/cart')}>
            <ArrowLeft size={16} /> Back to Cart
          </button>
          <h1>Checkout</h1>
          <p>Complete your order details</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 900, paddingBottom: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' }}>
          <form onSubmit={handleSubmit} noValidate>
            <div className="card" style={{ padding: '28px' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '24px', fontSize: '1.2rem' }}>Shipping Information</h3>

              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input className={`form-control ${errors.customerName ? 'error' : ''}`} name="customerName" value={form.customerName} onChange={handleChange} placeholder="John Doe" />
                {errors.customerName && <p className="form-error">{errors.customerName}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Email Address <span className="required">*</span></label>
                <input className={`form-control ${errors.customerEmail ? 'error' : ''}`} name="customerEmail" type="email" value={form.customerEmail} onChange={handleChange} placeholder="john@example.com" />
                {errors.customerEmail && <p className="form-error">{errors.customerEmail}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Shipping Address <span className="required">*</span></label>
                <textarea className={`form-control ${errors.shippingAddress ? 'error' : ''}`} name="shippingAddress" value={form.shippingAddress} onChange={handleChange} placeholder="Enter your full shipping address" rows={3} />
                {errors.shippingAddress && <p className="form-error">{errors.shippingAddress}</p>}
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full" style={{ justifyContent: 'center', marginTop: '8px' }} disabled={loading}>
                {loading ? 'Placing Order...' : `Place Order — ₹${totalPrice.toFixed(2)}`}
              </button>
            </div>
          </form>

          <div className="summary-box">
            <h4 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '16px', fontSize: '1.1rem' }}>Your Items</h4>
            {items.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '0.87rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{item.name} × {item.quantity}</span>
                <span style={{ fontWeight: 600 }}>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-total">
              <span>Total</span>
              <span style={{ color: 'var(--accent)' }}>₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
