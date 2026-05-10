# 🚀 Team Task Manager

A professional, full-stack project management application with role-based access control, task tracking, and a dynamic dashboard. Built specifically for teams to organize their workflow efficiently.

## 🌟 Key Features

* **Secure Authentication**: JWT-based Signup and Login with Bcrypt password hashing.
* **Role-Based Access Control (RBAC)**: 
  * **Admins**: Full control. Can create new projects, assign tasks to members, and view global company statistics.
  * **Members**: Focused workflow. Can only view tasks assigned specifically to them and update their progress.
* **Project & Team Management**: Organize tasks into distinct projects.
* **Task Assignment & Status Tracking**: Assign tasks to specific team members with due dates. Track progress with dynamic statuses (`To Do`, `In Progress`, `Done`).
* **Interactive Dashboard**: Real-time statistics including total projects, completed tasks, and overdue tasks.
* **Scalable Architecture**: Optimized API and UI capable of handling 3000+ users via debounced dynamic search and database limits.
* **Premium UI/UX**: Stunning modern glassmorphism design built purely with Vanilla CSS.

## 💻 Tech Stack

* **Frontend**: React.js (Vite), React Router, Axios, Lucide Icons, Vanilla CSS
* **Backend**: Node.js, Express.js
* **Database**: SQLite (via Prisma ORM) - *Easily swappable to PostgreSQL for production*
* **Authentication**: JSON Web Tokens (JWT)

---

## 🛠️ Local Development Setup

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Install Dependencies
You need to install the dependencies for both the frontend and backend.

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Database Initialization
The backend uses Prisma with SQLite for local development. Initialize the schema:

```bash
cd backend
npx prisma db push
```

### 4. Start the Application
You need two terminal windows to run both servers concurrently.

**Terminal 1: Backend**
```bash
cd backend
npm run dev
# The backend will start on http://localhost:3001
```

**Terminal 2: Frontend**
```bash
cd frontend
npm run dev
# The frontend will start on http://localhost:5173
```

Navigate to `http://localhost:5173` in your browser. Create an account, and make sure to select the **Admin** role if you wish to create projects and assign tasks!

---

## 🚀 Deployment Guide

### Vercel (Frontend Deployment)
The frontend is fully optimized for Vercel.
1. Connect your GitHub repository to Vercel.
2. Set the framework preset to **Vite**.
3. Deploy! 
*(Note: Ensure you update the API base URLs in `frontend/src/components` from `localhost:3001` to your live backend URL once deployed).*

### Railway (Backend Deployment)
For a production environment, you should use a persistent database like PostgreSQL.
1. Create a Railway project and provision a **PostgreSQL** database.
2. In `backend/prisma/schema.prisma`, change the provider:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Add the `DATABASE_URL` and `JWT_SECRET` environment variables in Railway.
4. Set the Start Command to: `npx prisma db push && node index.js`

---
*Developed as part of the Team Task Manager Assignment.*
