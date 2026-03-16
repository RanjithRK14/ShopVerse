import React from 'react';
import { ShoppingCart, Edit, Trash2, ImageOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductCard({ product, onDelete, showActions = false }) {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (product.stockQuantity === 0) {
      toast.error('Out of stock!');
      return;
    }
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    navigate(`/products/edit/${product.id}`);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete && onDelete(product.id);
  };

  return (
    <div className="product-card" onClick={() => !showActions && null}>
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} className="product-image" onError={e => e.target.style.display='none'} />
      ) : (
        <div className="product-image-placeholder"><ImageOff size={36} /></div>
      )}

      <div className="product-body">
        <span className="product-category-badge">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}

        <div className="product-footer">
          <span className="product-price">₹{Number(product.price).toFixed(2)}</span>
          <span className={`product-stock ${product.stockQuantity < 5 ? 'low' : ''}`}>
            {product.stockQuantity === 0 ? 'Out of stock' : `${product.stockQuantity} left`}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <button
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={handleAddToCart}
            disabled={product.stockQuantity === 0}
          >
            <ShoppingCart size={15} />
            Add to Cart
          </button>

          {showActions && (
            <>
              <button className="btn-icon" onClick={handleEdit} title="Edit">
                <Edit size={16} />
              </button>
              <button className="btn-icon danger" onClick={handleDelete} title="Delete">
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
