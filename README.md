# 📚 Smart Book Hub -- Full MEAN Stack Project

Smart Book Hub is an online platform where users can browse books, read
eBooks, place online orders, manage their profiles, and receive
personalized book recommendations.\
This project is built using the **MEAN Stack (MongoDB, Express.js,
Angular, Node.js)** with JWT authentication, admin panel, cart system,
and payment integration readiness.

------------------------------------------------------------------------

## 🚀 Features

### 👤 User Features

-   User registration & login (JWT based)
-   Browse all books with search & filters
-   View detailed book info
-   Add to cart / remove items
-   Place online orders
-   Read eBooks / PDFs
-   Personalized recommendations
-   Update user profile

### 🛠️ Admin Features

-   Add / edit / delete books
-   Upload cover images & PDFs
-   Manage users
-   Track all orders

------------------------------------------------------------------------

## 🧰 Tech Stack

  Layer      Technology
  ---------- --------------------------------------
  Frontend   Angular 15+, TypeScript, HTML, SCSS
  Backend    Node.js, Express.js
  Database   MongoDB
  Auth       JWT + Bcrypt
  Other      Multer (file upload), CORS, Mongoose

------------------------------------------------------------------------

## 📦 Installation Steps

### 1️⃣ Clone the project

``` bash
git clone https://github.com/yourusername/smart-book-hub.git
cd smart-book-hub
```

------------------------------------------------------------------------

## 🔧 Backend Installation

### 2️⃣ Go to backend folder

``` bash
cd backend
npm install
```

### 3️⃣ Create `.env` file

    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/smartbookhub
    JWT_SECRET=your_jwt_secret

### 4️⃣ Start backend

``` bash
npm start
```

------------------------------------------------------------------------

## 🎨 Frontend Installation

### 5️⃣ Go to frontend folder

``` bash
cd frontend
npm install
```

### 6️⃣ Run Angular

``` bash
ng serve --open
```

------------------------------------------------------------------------

## 📁 Project Folder Structure

    Smart-Book-Hub/
    │
    ├── backend/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   ├── middleware/
    │   └── uploads/
    │
    └── frontend/
        ├── src/app/
        ├── components/
        ├── services/
        └── assets/

------------------------------------------------------------------------

## 🔗 API Endpoints Summary

### User

-   POST /api/users/register\
-   POST /api/users/login\
-   GET /api/users/profile

### Books

-   GET /api/books\
-   GET /api/books/:id\
-   POST /api/books (Admin)\
-   PUT /api/books/:id (Admin)\
-   DELETE /api/books/:id (Admin)

### Orders

-   POST /api/orders\
-   GET /api/orders/user\
-   GET /api/orders (Admin)

------------------------------------------------------------------------

## 🎯 Future Enhancements

-   Payment Integration (Razorpay / Stripe)
-   Real-time book rating
-   AI-based personalized recommendations
-   Admin dashboard charts

------------------------------------------------------------------------

## 📄 License

This project is under **MIT License**.

------------------------------------------------------------------------

## ✨ Developed by Kalpana Gohil

CSE (Data Analytics) -- Smart Book Hub Project 2025
