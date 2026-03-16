import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Package, ClipboardList, Home, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">Shop<span className="logo-accent">Verse</span></span>
        </Link>

        <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <ul className={`navbar-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <li><NavLink to="/" end><Home size={16} />Home</NavLink></li>
          <li><NavLink to="/products"><Package size={16} />Products</NavLink></li>
          <li><NavLink to="/orders"><ClipboardList size={16} />Orders</NavLink></li>
          <li>
            <NavLink to="/cart">
              <ShoppingCart size={16} />
              Cart
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
