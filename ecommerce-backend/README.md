# 🛒 ShopVerse - E-Commerce Backend

Spring Boot monolithic backend with full CRUD operations for an e-commerce platform.

## 🚀 Tech Stack

- **Java 17**
- **Spring Boot 3.2**
- **Spring Data JPA**
- **H2 In-Memory Database** (auto-configured, no setup needed)
- **Bean Validation**
- **Maven**

## 📁 Project Structure

```
src/main/java/com/ecommerce/
├── EcommerceApplication.java        # Main entry point
├── config/
│   └── DataInitializer.java         # Seeds 12 sample products on startup
├── controller/
│   ├── ProductController.java        # Product CRUD endpoints
│   └── OrderController.java          # Order CRUD endpoints
├── service/
│   ├── ProductService.java
│   └── OrderService.java
├── repository/
│   ├── ProductRepository.java
│   └── OrderRepository.java
├── model/
│   ├── Product.java
│   ├── Order.java
│   └── OrderItem.java
├── dto/
│   ├── ProductDTO.java
│   └── OrderDTO.java
└── exception/
    ├── ResourceNotFoundException.java
    └── GlobalExceptionHandler.java
```

## ▶️ Running the Application

```bash
# Navigate to backend folder
cd ecommerce-backend

# Run with Maven
./mvnw spring-boot:run

# Or on Windows
mvnw.cmd spring-boot:run
```

Server starts on **http://localhost:8080**

## 🔍 H2 Console

Access the in-memory database at: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:ecommercedb`
- Username: `sa`
- Password: *(empty)*

## 📡 API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
| GET | `/api/products/search?keyword=` | Search products |
| GET | `/api/products/category/{cat}` | Get by category |
| GET | `/api/products/categories` | Get all categories |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/{id}` | Get order by ID |
| POST | `/api/orders` | Create new order |
| PATCH | `/api/orders/{id}/status` | Update order status |
| DELETE | `/api/orders/{id}` | Delete order |
| GET | `/api/orders/customer?email=` | Get orders by email |

## 📦 Sample Request Bodies

### Create Product
```json
{
  "name": "iPhone 15 Pro",
  "description": "Latest Apple flagship",
  "price": 999.99,
  "stockQuantity": 50,
  "category": "Electronics",
  "imageUrl": "https://example.com/image.jpg"
}
```

### Create Order
```json
{
  "customerName": "Jane Doe",
  "customerEmail": "jane@example.com",
  "shippingAddress": "123 Main St, City, Country",
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}
```

### Update Order Status
```json
{ "status": "SHIPPED" }
```

Order statuses: `PENDING` → `CONFIRMED` → `SHIPPED` → `DELIVERED` | `CANCELLED`
