# Smart Expense Tracker Web App

## 📌 Project Overview

The **Smart Expense Tracker Web App** is a full-stack personal finance management application designed to help users track income, expenses, budgets, and spending habits efficiently.

This project allows users to:

* Add and manage income/expenses
* Categorize transactions automatically
* Set monthly budgets
* Analyze spending using charts and dashboards
* Import transactions using CSV files
* Simulate OCR-based receipt scanning
* Track recurring expenses
* Support multi-currency transactions

The application demonstrates complete industry-level full-stack development skills using modern technologies.

---

# 🚀 Features

## 🔐 Authentication System

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Password Encryption using bcrypt

## 💰 Expense & Income Management

* Add income transactions
* Add expense transactions
* Edit/Delete transactions
* Category-based organization
* Filter transactions

## 📊 Dashboard & Analytics

* Monthly spending summary
* Income vs Expense overview
* Category-wise charts
* Budget analytics
* Cashflow tracking

## 📁 Import & Automation

* CSV transaction import
* OCR receipt scanning (stub)
* Recurring expense tracking
* Auto-categorization using keyword rules

## 🌍 Additional Features

* Multi-currency support
* Responsive design
* PWA support
* Dashboard reports
* Budget alerts

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Recharts / Chart.js
* React Router
* Axios

## Backend

* Node.js
* Express.js
* JWT Authentication
* Zod Validation
* bcryptjs

## Database

* MongoDB / PostgreSQL
* Prisma ORM / Mongoose

## Tools & Deployment

* GitHub
* Docker
* Postman
* VS Code

---

# 🧠 Problem Statement

Managing personal finances manually is difficult and time-consuming. Many users struggle to:

* Track where money is spent
* Maintain monthly budgets
* Analyze spending habits
* Organize transactions

This project solves these problems by providing a centralized platform for expense management and financial analysis.

---

# 🎯 Objectives

* Build a complete full-stack finance application
* Learn frontend and backend integration
* Implement authentication and authorization
* Work with databases and APIs
* Create responsive dashboards and charts
* Develop industry-oriented portfolio projects

---

# 🏗️ System Architecture

```text
Frontend (React + Tailwind)
        ↓
REST API Calls
        ↓
Backend (Node.js + Express)
        ↓
Authentication Middleware (JWT)
        ↓
Database (MongoDB/PostgreSQL)
```

---

# 📂 Folder Structure

```text
Smart-Expense-Tracker-Web-App/
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── README.md
├── .gitignore
└── docs/
```

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/smart-expense-tracker-web-app.git
cd smart-expense-tracker-web-app
```

---

# 📦 Backend Setup

## Install Dependencies

```bash
cd server
npm install
```

## Create .env File

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

## Run Backend

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

# 💻 Frontend Setup

## Install Dependencies

```bash
cd client
npm install
```

## Create .env File

```env
VITE_API_URL=http://localhost:5000
```

## Run Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend

```env
PORT=5000
MONGO_URI=
JWT_SECRET=
```

## Frontend

```env
VITE_API_URL=http://localhost:5000
```

---

# 📊 Main Modules

## 👤 Authentication Module

* User Registration
* User Login
* JWT Token Validation
* Protected APIs

## 💳 Transaction Module

* Add Transactions
* Update Transactions
* Delete Transactions
* View Transaction History

## 📈 Dashboard Module

* Spending Analytics
* Monthly Reports
* Budget Overview
* Charts & Visualization

## 💡 Budget Module

* Set Monthly Budget
* Budget Alerts
* Spending Limit Tracking

## 📁 CSV Import Module

* Upload transaction CSV
* Parse CSV data
* Store imported transactions

---

# 📡 API Endpoints

## Authentication APIs

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| POST   | /auth/register | Register User |
| POST   | /auth/login    | Login User    |

## Transaction APIs

| Method | Endpoint          | Description        |
| ------ | ----------------- | ------------------ |
| GET    | /transactions     | Get Transactions   |
| POST   | /transactions     | Add Transaction    |
| PUT    | /transactions/:id | Update Transaction |
| DELETE | /transactions/:id | Delete Transaction |

## Budget APIs

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET    | /budgets | Get Budgets |
| POST   | /budgets | Add Budget  |

---

# 🗄️ Database Collections

## Users Collection

```json
{
  "name": "Prarthana",
  "email": "user@gmail.com",
  "password": "hashed_password"
}
```

## Transactions Collection

```json
{
  "amount": 500,
  "category": "Food",
  "type": "Expense",
  "date": "2026-05-28"
}
```

## Budgets Collection

```json
{
  "category": "Shopping",
  "limit": 10000,
  "month": "May"
}
```

---

# 📸 Screenshots To Include

Add screenshots for:

* Login Page
* Register Page
* Dashboard
* Add Transaction Form
* Transaction List
* Budget Summary
* Charts & Analytics
* CSV Import
* MongoDB Collections
* API Testing in Postman
* GitHub Repository

---

# 🧪 Testing

## Backend Testing

* Postman API Testing
* JWT Authentication Testing
* CRUD API Testing

## Frontend Testing

* Form Validation
* Responsive UI Testing
* Dashboard Rendering

---

# 🔒 Security Features

* JWT Authentication
* Password Hashing
* Protected Routes
* Input Validation
* Error Handling
* Environment Variables

---

# 🌟 Real-World Applications

* Personal finance tracking
* Student budgeting systems
* Small business expense management
* Subscription tracking
* FinTech dashboards
* Employee reimbursement systems

---

# 📚 Learning Outcomes

Through this project, I learned:

✅ Full Stack Development
✅ REST API Development
✅ Authentication & Authorization
✅ Database Design
✅ CRUD Operations
✅ Dashboard Analytics
✅ Chart Integration
✅ Frontend + Backend Integration
✅ GitHub Project Management
✅ Industry-Level Project Structure

---

# 📈 Future Enhancements

* AI Expense Prediction
* UPI Integration
* Email Notifications
* PDF Reports
* Mobile App Version
* Real OCR Integration
* Bank Statement Sync
* Advanced Analytics

---

# 🤝 Contribution

Contributions are welcome.
Feel free to fork this repository and improve the project.

---

# 📌 GitHub Repository Tips

## Best Repository Name

```text
Smart-Expense-Tracker-Web-App
```

## Recommended Tags

```text
reactjs nodejs express mongodb fullstack finance-tracker expense-tracker jwt tailwindcss webapp
```

---

# ⚠️ Important Notes

❌ Never upload `.env` file to GitHub.

✅ Upload `.env.example` instead.

✅ Add `node_modules` to `.gitignore`.

---

# 🙏 Acknowledgement

Special thanks to **Umesh Yadhav Sir** for the valuable guidance, mentorship, and continuous support throughout the project development journey.

---

# 📬 Contact

## Name

Prarthana Panikar

---

# ⭐ Final Note

This project is designed as an industry-oriented full-stack application that demonstrates practical development skills, problem-solving abilities, and real-world software engineering practices.

If you found this project useful, consider giving it a ⭐ on GitHub.
