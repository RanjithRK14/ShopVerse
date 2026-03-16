# 🛒 ShopVerse - E-Commerce Frontend

React frontend for the ShopVerse e-commerce platform with full CRUD operations and mobile-responsive design.

## 🚀 Tech Stack

- **React 18**
- **React Router DOM 6** – client-side routing
- **Axios** – HTTP requests
- **React Hot Toast** – notifications
- **Lucide React** – icons
- **CSS Custom Properties** – theming & design system

## 📁 Project Structure

```
src/
├── App.js                      # Root component + routing
├── App.css                     # Global styles & design system
├── index.js                    # Entry point
├── context/
│   └── CartContext.js          # Cart state management (useReducer)
├── services/
│   └── api.js                  # Axios API client
├── components/
│   ├── Navbar.js               # Responsive navigation
│   └── ProductCard.js          # Reusable product card
└── pages/
    ├── HomePage.js             # Landing page with featured products
    ├── ProductsPage.js         # Product catalog with search/filter
    ├── ProductFormPage.js      # Create & Edit product form
    ├── CartPage.js             # Shopping cart
    ├── CheckoutPage.js         # Checkout form + order creation
    └── OrdersPage.js           # Orders management with status updates
```

## ▶️ Running the Application

```bash
# Navigate to frontend folder
cd ecommerce-frontend

# Install dependencies
npm install

# Start development server
npm start
```

App runs on **http://localhost:3000**

> ⚠️ Make sure the backend is running on port 8080 before starting the frontend.

## ✨ Features

### Products
- ✅ View all products in a responsive grid
- ✅ Search by name/description
- ✅ Filter by category
- ✅ Create product with live preview
- ✅ Edit existing product
- ✅ Delete product with confirmation
- ✅ Add to cart with stock validation

### Cart
- ✅ Persistent cart state (in-memory via Context API)
- ✅ Adjust quantities / remove items
- ✅ Running total calculation

### Checkout
- ✅ Customer information form with validation
- ✅ Order confirmation screen
- ✅ Cart auto-clears after successful order

### Orders
- ✅ View all orders in a sortable table
- ✅ Expand order to view items
- ✅ Update order status inline
- ✅ Search/filter orders
- ✅ Delete order with confirmation

## 📱 Responsive Design

- Mobile-first CSS with breakpoints at 480px, 768px
- Hamburger navigation menu on mobile
- 2-column product grid on small screens
- Stacked layouts on mobile (cart, checkout)
- Touch-friendly buttons and controls

## 🎨 Design

- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Colors**: Deep navy primary, crimson accent, warm off-white background
- **Dark navbar** with glassmorphism effect
- **Animated hover states** on cards
- **Status badges** with semantic colors
