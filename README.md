# Team Task Manager

A full-stack project management application with role-based access control, task tracking, and a dynamic dashboard. Built with React (Vite), Express.js, Prisma, and Vanilla CSS.

## Features
- **Authentication**: JWT-based Signup/Login
- **Role-based Access Control**: Admin and Member roles
- **Project Management**: Create and manage projects
- **Task Tracking**: Assign tasks, set due dates, and update statuses (To Do, In Progress, Done)
- **Interactive Dashboard**: View real-time stats and manage recent tasks
- **Modern UI**: Stunning glassmorphism design with responsive vanilla CSS

## Project Structure
- `/frontend` - React (Vite) application
- `/backend` - Express.js REST API with Prisma and SQLite

## Local Development Setup

1. **Install Dependencies**
   Navigate to both `frontend` and `backend` directories and install dependencies:
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Database Setup**
   The project uses SQLite for local development. Sync the database schema:
   ```bash
   cd backend
   npx prisma db push
   ```

3. **Environment Variables**
   Create a `.env` file in the `backend` directory:
   ```
   PORT=3001
   JWT_SECRET=your_super_secret_key
   ```

4. **Start Development Servers**
   Run the backend and frontend concurrently:
   ```bash
   # Terminal 1 (Backend)
   cd backend && npm start

   # Terminal 2 (Frontend)
   cd frontend && npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Deployment to Railway (Mandatory Instructions)

To deploy this application to Railway and make it fully functional:

1. Create a GitHub repository and push this code.
2. Go to [Railway.app](https://railway.app) and create a New Project -> "Deploy from GitHub repo".
3. **Important**: Since Railway environments are ephemeral, SQLite is not recommended for production.
   - Provision a PostgreSQL database in your Railway project.
   - Update `backend/prisma/schema.prisma` provider to `postgresql`:
     ```prisma
     datasource db {
       provider = "postgresql"
       url      = env("DATABASE_URL")
     }
     ```
   - Add `DATABASE_URL` and `JWT_SECRET` to your backend Railway service variables.
4. Set the **Start Command** for the backend in Railway to: `npx prisma db push && node index.js`.
5. Deploy the `frontend` directory as a static site or Node service with build command `npm run build` and start command `npm run preview`. Add the backend URL to your frontend's API calls.

## Demo Video
A browser recording demonstration has been generated to showcase the core functionalities (Login, Dashboard, Project Creation, and Task Assignment). You can find the attached WebP recording generated during the automated session!
