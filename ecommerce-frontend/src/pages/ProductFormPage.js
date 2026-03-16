import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, ImageOff } from 'lucide-react';
import { productAPI } from '../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['Electronics', 'Fashion', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys', 'Automotive', 'Garden', 'Other'];

const initialForm = {
  name: '', description: '', price: '', stockQuantity: '', category: '', imageUrl: ''
};

export default function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      productAPI.getById(id)
        .then(res => setForm({
          name: res.data.name || '',
          description: res.data.description || '',
          price: res.data.price || '',
          stockQuantity: res.data.stockQuantity || '',
          category: res.data.category || '',
          imageUrl: res.data.imageUrl || '',
        }))
        .catch(() => { toast.error('Product not found'); navigate('/products'); })
        .finally(() => setFetching(false));
    }
  }, [id, isEdit, navigate]);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Price must be a positive number';
    if (!form.stockQuantity || isNaN(form.stockQuantity) || Number(form.stockQuantity) < 0) e.stockQuantity = 'Stock must be 0 or more';
    if (!form.category) e.category = 'Please select a category';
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
    const payload = {
      ...form,
      price: parseFloat(form.price),
      stockQuantity: parseInt(form.stockQuantity),
    };

    try {
      if (isEdit) {
        await productAPI.update(id, payload);
        toast.success('Product updated successfully!');
      } else {
        await productAPI.create(payload);
        toast.success('Product created successfully!');
      }
      navigate('/products');
    } catch (err) {
      toast.error(err.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading-container"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <button className="btn btn-outline btn-sm" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', marginBottom: '16px' }} onClick={() => navigate('/products')}>
            <ArrowLeft size={16} /> Back
          </button>
          <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
          <p>{isEdit ? 'Update product information' : 'Fill in the details to add a new product'}</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 860, paddingBottom: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px', alignItems: 'start' }}>
          <form onSubmit={handleSubmit} noValidate>
            <div className="card" style={{ padding: '28px' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '24px', fontSize: '1.2rem' }}>Product Details</h3>

              <div className="form-group">
                <label className="form-label">Product Name <span className="required">*</span></label>
                <input className={`form-control ${errors.name ? 'error' : ''}`} name="name" value={form.name} onChange={handleChange} placeholder="e.g. iPhone 15 Pro" />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" name="description" value={form.description} onChange={handleChange} placeholder="Describe the product..." rows={4} style={{ resize: 'vertical' }} />
                <p className="form-hint">{form.description.length}/1000 characters</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Price (₹) <span className="required">*</span></label>
                  <input className={`form-control ${errors.price ? 'error' : ''}`} name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} placeholder="0.00" />
                  {errors.price && <p className="form-error">{errors.price}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label">Stock Quantity <span className="required">*</span></label>
                  <input className={`form-control ${errors.stockQuantity ? 'error' : ''}`} name="stockQuantity" type="number" min="0" value={form.stockQuantity} onChange={handleChange} placeholder="0" />
                  {errors.stockQuantity && <p className="form-error">{errors.stockQuantity}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category <span className="required">*</span></label>
                <select className={`form-control ${errors.category ? 'error' : ''}`} name="category" value={form.category} onChange={handleChange}>
                  <option value="">Select a category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="form-error">{errors.category}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input className="form-control" name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" />
                <p className="form-hint">Paste a direct image URL for the product photo</p>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '8px' }}>
                <button type="button" className="btn btn-outline" onClick={() => navigate('/products')}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  <Save size={16} />
                  {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </div>
          </form>

          {/* Preview */}
          <div className="card" style={{ padding: '24px' }}>
            <h4 style={{ fontWeight: 700, marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>Preview</h4>
            {form.imageUrl ? (
              <img src={form.imageUrl} alt="preview" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }} onError={e => e.target.style.display = 'none'} />
            ) : (
              <div style={{ width: '100%', height: '180px', background: '#f0f0f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px', color: 'var(--text-muted)' }}>
                <ImageOff size={32} />
              </div>
            )}
            {form.category && <span className="product-category-badge">{form.category}</span>}
            <h3 className="product-name" style={{ marginTop: '8px' }}>{form.name || 'Product Name'}</h3>
            {form.description && <p className="product-description">{form.description}</p>}
            <div className="product-footer">
              <span className="product-price">₹{form.price ? Number(form.price).toFixed(2) : '0.00'}</span>
              <span className="product-stock">{form.stockQuantity || 0} in stock</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
