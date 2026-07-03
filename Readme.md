<div align="center">

# 🛒 ShopSphere API

### A Professional Shopping Management REST API built with Node.js, Express.js & MySQL

![Node.js](https://img.shields.io/badge/Node.js-22+-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-5.x-black?style=for-the-badge&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?style=for-the-badge&logo=mysql)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

A scalable backend application following the **MVC Architecture** for managing Products, Customers, and Orders with MySQL.

</div>

---

# 📖 Overview

ShopSphere API is a backend shopping management system developed using **Node.js**, **Express.js**, and **MySQL**.

The project demonstrates how modern REST APIs are built using a clean MVC architecture with separate Controllers, Models, Routes, Middleware, and Database layers.

It provides complete CRUD functionality along with dashboard statistics, search, filtering, and relational database operations.

---

# 🚀 Features

- ✅ MVC Architecture
- ✅ REST API
- ✅ MySQL Database
- ✅ Product CRUD
- ✅ Customer CRUD
- ✅ Order CRUD
- ✅ Dashboard Statistics
- ✅ Search Products
- ✅ Category Filter
- ✅ Environment Variables
- ✅ Request Logger
- ✅ Error Handling Middleware
- ✅ Clean Folder Structure
- ✅ JSON Responses

---

# 🏗 Project Architecture

```text
                Client

                   │

                   ▼

             Express Server

                   │

        ┌──────────┴──────────┐
        │                     │

        ▼                     ▼

    Middleware             Routes

                               │

                               ▼

                         Controllers

                               │

                               ▼

                            Models

                               │

                               ▼

                           MySQL Database
```

---

# 📂 Folder Structure

```text
ShopSphere
│
├── config
│   └── db.js
│
├── controllers
│   ├── productController.js
│   ├── customerController.js
│   ├── orderController.js
│   └── dashboardController.js
│
├── database
│   └── shopping_db.sql
│
├── middleware
│   ├── logger.js
│   ├── errorHandler.js
│   └── validateProduct.js
│
├── models
│   ├── productModel.js
│   ├── customerModel.js
│   ├── orderModel.js
│   └── dashboardModel.js
│
├── routes
│   ├── productRoutes.js
│   ├── customerRoutes.js
│   ├── orderRoutes.js
│   └── dashboardRoutes.js
│
├── .env
├── app.js
├── package.json
└── README.md
```

---

# ⚙️ Technologies Used

| Technology | Purpose |
|------------|----------|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| MySQL | Database |
| mysql2 | Database Driver |
| dotenv | Environment Variables |
| JavaScript | Programming Language |

---

# 💻 Installation

## Clone Repository

```bash
git clone https://github.com/Napa-Guna-Sai-Sujith/ShopSphere.git
```

```bash
cd ShopSphere
```

---

## Install Packages

```bash
npm install
```

---

## Configure Environment Variables

Create a `.env` file.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shopping_db
PORT=3000
```

---

## Import Database

Import

```
database/shopping_db.sql
```

---

## Start Server

```bash
npm start
```

or

```bash
node app.js
```

---

# 🌍 Base URL

```
http://localhost:3000
```

---

# 📌 API Endpoints

## Products

| Method | Endpoint |
|----------|----------------------|
| GET | /products |
| GET | /products/:id |
| POST | /products |
| PUT | /products/:id |
| DELETE | /products/:id |
| GET | /products/search?name=Pizza |
| GET | /products/category/Food |

---

## Customers

| Method | Endpoint |
|----------|----------------|
| GET | /customers |
| GET | /customers/:id |
| POST | /customers |
| PUT | /customers/:id |
| DELETE | /customers/:id |

---

## Orders

| Method | Endpoint |
|----------|---------------|
| GET | /orders |
| POST | /orders |
| DELETE | /orders/:id |

---

## Dashboard

| Method | Endpoint |
|----------|----------------|
| GET | /dashboard |

---

# 🗄 Database Design

## Product

| Field | Type |
|---------|----------|
| product_id | INT |
| pname | VARCHAR |
| category | VARCHAR |
| price | INT |
| stock | INT |
| created_at | TIMESTAMP |

---

## Customer

| Field | Type |
|---------|----------|
| customer_id | INT |
| cname | VARCHAR |
| email | VARCHAR |
| phone | VARCHAR |
| address | VARCHAR |
| created_at | TIMESTAMP |

---

## Orders

| Field | Type |
|---------|----------|
| order_id | INT |
| customer_id | INT |
| product_id | INT |
| quantity | INT |
| total_price | INT |
| order_date | TIMESTAMP |

---

# 📊 Dashboard Example

```json
{
  "totalProducts": 20,
  "totalCustomers": 15,
  "totalOrders": 12,
  "totalRevenue": 85400,
  "averagePrice": 4270,
  "highestPrice": 60000,
  "lowestPrice": 150
}
```

---

# 🖼 Screenshots

## Home API

Replace with your screenshot after uploading it to GitHub.

```
images/home.png
```

---

## Products API

```
images/products.png
```

---

## Dashboard API

```
images/dashboard.png
```

---

## Database

```
images/database.png
```

---

# 🧩 ER Diagram

```
+------------+        +-----------+        +------------+
| Customer   |        |  Orders   |        |  Product   |
+------------+        +-----------+        +------------+
| customer_id|<------>|customer_id|        |product_id  |
| cname      |        |product_id |<------>| pname      |
| email      |        | quantity  |        | category   |
| phone      |        |total_price|        | price      |
| address    |        |order_date |        | stock      |
+------------+        +-----------+        +------------+
```

---

# 📈 Future Enhancements

- JWT Authentication
- User Login
- Password Hashing
- Admin Panel
- Pagination
- Sorting
- Product Images
- Swagger Documentation
- Docker
- Unit Testing
- React Frontend
- Deployment

---

# 🎯 Learning Outcomes

- MVC Architecture
- REST API Development
- CRUD Operations
- SQL JOIN Queries
- Express.js
- MySQL Integration
- Middleware
- Environment Variables
- Error Handling
- Professional Backend Structure

---

# 👨‍💻 Author

**Guna Sai**

**GitHub**

https://github.com/Napa-Guna-Sai-Sujith

---

# ⭐ Show Your Support

If you found this project helpful, please give it a ⭐ on GitHub.

It motivates future development and helps others discover the project.

---

# 📜 License

This project is licensed under the **MIT License**.