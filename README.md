<div align="center">

# 🖤 Noir Perfume

### Full-Stack E-Commerce Platform for Niche & Designer Fragrances

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<br/>

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Noir%20Perfume-C06C7A?style=for-the-badge&logo=railway&logoColor=white)](https://web-project-production-7862.up.railway.app/)

</div>

---

## 📌 Project Overview

**Noir Perfume** is a full-stack e-commerce web application designed for browsing, discovering, and purchasing niche and designer fragrances.

The platform provides a complete online shopping experience with product browsing, filtering, favorites, shopping cart functionality, reviews, checkout, user authentication, and administrative product and order management.

The application was built using a structured **MVC architecture** with **Node.js, Express.js, MongoDB, and EJS**.

---

## 🌐 Live Application

<div align="center">

### 🛍️ Try Noir Perfume Online

[![Open Website](https://img.shields.io/badge/Open%20Live%20Website-Noir%20Perfume-C06C7A?style=for-the-badge&logo=railway&logoColor=white)](https://web-project-production-7862.up.railway.app/)

**https://web-project-production-7862.up.railway.app/**

</div>

---

## 🖼️ Project Preview

### 🏠 Home Page

<div align="center">

<img src="screenshots/homepage.png" alt="Noir Perfume Home Page" width="100%">

</div>

---

### 🛍️ Product Catalog

<div align="center">

<img src="screenshots/products.png" alt="Noir Perfume Product Catalog" width="100%">

</div>

The shop page allows users to browse the perfume collection and filter products by:

- Category
- Search keywords
- Price
- Availability

Users can also quickly add products to their cart or favorites.

---

### 🌸 Product Details

<div align="center">

<img src="screenshots/product-details.png" alt="Noir Perfume Product Details" width="100%">

</div>

Each perfume includes detailed product information such as:

- Product name
- Price
- Bottle size
- Quantity selection
- Add to Cart
- Buy Now
- Favorites
- Fragrance notes
- Related products

---

### 🖤 About Noir

<div align="center">

<img src="screenshots/other-pages.png" alt="Noir Perfume About Page" width="100%">

</div>

The website follows a minimal luxury visual identity designed around a modern fragrance-shopping experience.

---

# ✨ Main Features

## 👤 User Experience

- User registration
- Login and logout
- Session management
- Shopping cart
- Wishlist / favorites
- Product reviews
- Checkout process
- Order creation
- Responsive interface
- English and Arabic support

---

## 🛍️ Product Experience

Users can:

- Browse perfume collections
- Search products
- Filter products
- View detailed perfume information
- Select bottle size
- Change quantity
- Add products to cart
- Add products to favorites
- View related products
- Submit reviews

---

## 🔐 Authentication & Security

The application includes:

- User registration and login
- Session-based authentication
- Role-based access control
- Frontend validation
- Backend validation
- Secure password storage
- HTTPS support

---

## 🛠️ Admin Dashboard

Administrative functionality allows authorized users to manage the platform.

Admin operations include:

- Add products
- Update products
- Delete or hide products
- Manage orders
- Manage product information
- Upload product images

---

# 🧱 Architecture

The project follows the **MVC — Model View Controller** architecture.

```text
Application
│
├── Models
│   └── MongoDB data models
│
├── Views
│   └── EJS templates
│
├── Controllers
│   └── Application logic
│
├── Routes
│   └── Application endpoints
│
└── Public
    ├── CSS
    ├── JavaScript
    └── Images
```

This structure separates the application's data, business logic, routes, and user interface to improve maintainability and scalability.

---

# 🗄️ Database

## MongoDB

**MongoDB** is used as the application's database for storing and managing platform data.

The database supports information related to:

- Users
- Products
- Orders
- Reviews
- Shopping data

MongoDB is integrated with the Node.js backend to support dynamic application functionality and CRUD operations.

---

# 🔄 CRUD Operations

The application implements CRUD functionality across major areas of the platform.

### Create

- User registration
- Product creation
- Order creation
- Reviews

### Read

- Product catalog
- Product details
- User information
- Orders
- Reviews

### Update

- Product information
- User-related information
- Administrative data
- Orders

### Delete

- Products
- Reviews or administrative records where applicable

---

# 🌐 External API Integration

The project integrates external APIs to extend the functionality of the application.

External API functionality includes:

- Currency conversion
- External information services

API requests are integrated into the application's routes and backend logic.

---

# ⚡ AJAX & Fetch

The application uses asynchronous frontend-to-backend communication through the **Fetch API**.

This allows parts of the website to interact with the backend without requiring a complete page reload.

---

# 📤 Image Uploading

Product image uploading is supported through **Cloudinary**.

This allows product images to be uploaded and managed externally while being integrated with product information in the application.

---

# 🌍 Localization

The platform includes multilingual support for:

- 🇬🇧 English
- 🇪🇬 Arabic

The interface also supports localized presentation of application content.

---

# 📱 Responsive Design

The interface was designed to support different screen sizes and provide a consistent user experience across devices.

Responsive design techniques were applied throughout the application.

---

# 🌐 Deployment & HTTPS

The application was deployed online using **Railway** and configured for secure HTTPS communication.

### 🚀 Live Application

➡️ **[Visit Noir Perfume](https://web-project-production-7862.up.railway.app/)**

```text
https://web-project-production-7862.up.railway.app/
```

---

# 🛠️ Technologies Used

## Backend

`Node.js`  
`Express.js`

## Database

`MongoDB`

## Frontend

`HTML`  
`CSS`  
`JavaScript`  
`EJS`

## APIs & Asynchronous Communication

`External APIs`  
`Fetch API`  
`AJAX`

## Cloud & Deployment

`Cloudinary`  
`Railway`  
`HTTPS`

## Architecture

`MVC`

---

# 👩‍💻 My Contribution

This project was developed as a **team project** for the Web Application Development course.

My main individual contributions included:

## 🛣️ Application Routing

I developed and configured application routes, including:

- Page routes
- Authentication-related routes
- External API routes

## 🌐 External API Integration

I worked on integrating external APIs into the application, including functionality related to:

- Currency conversion
- External information services

## 🎨 Team Contributions

I also contributed with the team to:

- Responsive UI development
- UI/UX improvements
- Navigation
- Frontend interactions

---

# 🧪 Main Use Cases

## 1️⃣ User Registration & Authentication

```text
User creates an account
        ↓
Input validation
        ↓
Password secured
        ↓
User logs in
        ↓
Session created
```

---

## 2️⃣ Product Browsing & Checkout

```text
Browse Products
      ↓
Filter / Search
      ↓
View Product
      ↓
Add to Cart
      ↓
Apply Promo Code
      ↓
Checkout
      ↓
Order Stored in MongoDB
```

---

## 3️⃣ Admin Product Management

```text
Admin Login
     ↓
Dashboard
     ↓
Add / Update / Delete Product
     ↓
Upload Product Image
     ↓
MongoDB Updated
```

---

# 📂 Repository Structure

```text
perfume-ecommerce-website/
│
├── README.md
│
├── Backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── public/
│   ├── routes/
│   ├── views/
│   ├── app.js
│   └── package.json
│
├── screenshots/
│   ├── homepage.png
│   ├── products.png
│   ├── product-details.png
│   └── other-pages.png
│
└── .gitignore
```

---

# ⚠️ Environment Variables

Sensitive configuration values should **not** be committed to GitHub.

Examples include:

```text
MONGODB_URI=
SESSION_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Store these values inside a `.env` file and include `.env` in `.gitignore`.

---

# 🚫 .gitignore

Use the following `.gitignore` file:

```gitignore
node_modules/
.env
.env.*
npm-debug.log*
.DS_Store
```

---

# 🎓 Academic Context

**Course:** SWE230 — Web Application Development  
**Project:** Online Perfume Store  
**Institution:** Misr International University  
**Project Type:** Team Project  
**Semester:** Spring 2026

---

# 📚 What I Gained From This Project

This project strengthened my practical understanding of full-stack web application development and gave me hands-on experience with:

- Full-stack application development
- Node.js and Express.js
- MongoDB database integration
- MVC architecture
- Application routing
- External API integration
- Authentication and sessions
- CRUD operations
- EJS server-side rendering
- AJAX and Fetch
- Responsive UI development
- Localization
- Deployment
- HTTPS configuration
- Team-based software development

---

<div align="center">

### 🖤 Discover • Build • Develop

# Noir Perfume

[![Live Demo](https://img.shields.io/badge/Visit%20Live%20Application-C06C7A?style=for-the-badge&logo=railway&logoColor=white)](https://web-project-production-7862.up.railway.app/)

</div>
