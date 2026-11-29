
<div align="center">

# 🍽️ Restaurant Management System

### A Full-Stack Restaurant Management Platform

<p>
  A full-stack restaurant management application built with React, Node.js, Express.js and MySQL, providing a centralized platform for managing restaurant operations, authentication, ingredients, products and business analytics.
</p>

<p>
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-Framework-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
</p>

<p>
  <img src="https://img.shields.io/badge/Authentication-JWT-orange?style=flat-square" alt="JWT">
  <img src="https://img.shields.io/badge/Styling-Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
</p>

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Security](#-security)
- [Future Improvements](#-future-improvements)
- [License](#-license)

---

## 📖 Overview

The **Restaurant Management System** is a full-stack web application designed to centralize restaurant management operations.

The application provides authentication and authorization mechanisms, ingredient and product management functionality, and a dashboard for visualizing restaurant performance and revenue information.

The system is built using React for the frontend, Node.js and Express.js for the backend, and MySQL for data storage.

---

## ✨ Features

### 🔐 Authentication & Authorization

- User registration and login.
- JWT-based authentication.
- Password hashing using `bcryptjs`.
- Role-based access control.
- Admin-protected operations.

### 🥬 Ingredient Management

- Add ingredients.
- Retrieve ingredient information.
- Manage ingredient records.

### 🍔 Product Management

- Add restaurant products.
- Retrieve product information.

### 📊 Dashboard & Analytics

- Revenue information.
- Key Performance Indicators (KPIs).
- Visual data representation using Chart.js.

---

## 📸 Screenshots

### Dashboard

<img src="https://github.com/user-attachments/assets/5b889538-dd20-4b6d-8204-dad8855ecb11" alt="Restaurant Management System Dashboard" width="100%">

### Dashboard Analytics

<img src="https://github.com/user-attachments/assets/b8b0ff1e-41b6-4467-8f8a-c61e2ff0ec1a" alt="Restaurant Management System Analytics" width="100%">

### Restaurant Management Interface

<img src="https://github.com/user-attachments/assets/25abcbbc-3f22-4e72-a114-bbaf4d694dac" alt="Restaurant Management System Interface" width="100%">

### Product Management Interface

<img src="https://github.com/user-attachments/assets/693a2fe2-0f4b-4e11-859b-df23daecd840" alt="Restaurant Management System Product Interface" width="100%">

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| Tailwind CSS | Styling |
| React Router | Client-side routing |
| Chart.js | Data visualization |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | API development |
| MySQL | Relational database |
| JWT | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment configuration |

---

## 📁 Project Structure

```text
Restaurant-management-system/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── ...
│
├── restaurant-management/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

Make sure the following are installed:

- [Node.js](https://nodejs.org/)
- npm
- [MySQL Server](https://dev.mysql.com/downloads/)
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/Qmelon403/Restaurant-management-system.git

cd Restaurant-management-system
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` and configure the required environment variables.

Example:

```env
JWT_SECRET=your_random_secret
```

Configure your MySQL database connection according to the backend configuration.

Start the backend server:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd restaurant-management
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL displayed by Vite in your terminal.

---

## 🔒 Security

- JWT-based authentication.
- Password hashing using `bcryptjs`.
- Protected API endpoints.
- Role-based authorization for administrative operations.
- Environment variables for sensitive configuration.

---

## 🔮 Future Improvements

- Expand inventory management.
- Improve sales and revenue reporting.
- Add additional user roles and permissions.
- Introduce advanced analytics.
- Improve mobile responsiveness.

---

## 📄 License

This project is licensed under the MIT License.

```text
MIT License

Copyright (c) 2026 Qmelon403

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

---

<div align="center">

**Built with React, Node.js, Express.js and MySQL.**

</div>




