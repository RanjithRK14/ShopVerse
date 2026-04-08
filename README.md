# ShopVerse – E-Commerce Platform

## 🚀 Overview
ShopVerse is a full-stack e-commerce application built using **Spring Boot and React**. It allows users to manage products and perform CRUD operations with a clean and scalable backend architecture.

---

## 🌐 Live Demo
[https://shopverse-app.netlify.app](https://shopverse-app.netlify.app)

---

## ✨ Features
- Product management (Create, Read, Update, Delete)  
- RESTful API integration  
- Persistent data storage using MySQL  
- Responsive frontend built with React  
- Modular and maintainable backend design  

---

## 🏗️ Architecture
The application follows a **client-server architecture**:

Frontend (React) → Backend (Spring Boot REST APIs) → Database (MySQL)

---

## 🛠️ Tech Stack

### Backend
- Java  
- Spring Boot  
- Spring Data JPA  
- Hibernate  
- REST APIs  

### Frontend
- React.js  
- HTML, CSS  
- Axios (API calls)  

### Database
- MySQL  

---

## 📡 API Endpoints

### Product APIs
- `GET /api/products` → Get all products  
- `GET /api/products/{id}` → Get product by ID  
- `POST /api/products` → Add new product  
- `PUT /api/products/{id}` → Update product  
- `DELETE /api/products/{id}` → Delete product  

---

## ⚙️ Local Setup

### Backend

1. Clone repository
```bash
git clone https://github.com/RanjithRK14/ShopVerse.git
```
2. Configure database in application.properties
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_db
spring.datasource.username=root
spring.datasource.password=your_password
```
3. Run Spring Boot application

---

### Frontend

1. Navigate to frontend folder
```bash
cd frontend
```
2. Install dependencies
```bash
npm install
```
3. Run application
```bash
npm start
```

---

## 📂 Project Structure
```bash
backend/
  controller/
  service/
  repository/
  model/

frontend/
  components/
  pages/
  services/
```

---

## 📈 Key Highlights
- Developed RESTful APIs using Spring Boot for product management
- Implemented full CRUD operations with MySQL database
- Designed modular backend architecture using layered approach
- Integrated frontend with backend using API calls

---

## 📌 Future Improvements
- Add user authentication (JWT)
- Implement cart and order management
- Add payment integration
- Improve UI/UX

---

## 👨‍💻 Author

Ranjith Kumar
