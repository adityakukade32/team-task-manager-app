const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

app.use(cors());
app.use(express.json());

// --- Authentication Middleware ---
const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ error: 'Admin access required' });
  next();
};

// --- Routes ---
// 1. Auth
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, role: role || 'Member' },
    });
    res.json({ message: 'User created successfully' });
  } catch (error) {
    res.status(400).json({ error: 'Email already exists or invalid data' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ error: 'Invalid email or password' });

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) return res.status(400).json({ error: 'Invalid email or password' });

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

// 2. Projects
app.get('/api/projects', authenticate, async (req, res) => {
  const projects = await prisma.project.findMany({
    include: { owner: true, tasks: true },
  });
  res.json(projects);
});

app.post('/api/projects', authenticate, requireAdmin, async (req, res) => {
  const { name, description } = req.body;
  const project = await prisma.project.create({
    data: { name, description, ownerId: req.user.id },
  });
  res.json(project);
});

// 3. Tasks
app.get('/api/tasks', authenticate, async (req, res) => {
  const { projectId } = req.query;
  const where = projectId ? { projectId: parseInt(projectId) } : {};
  const tasks = await prisma.task.findMany({
    where,
    include: { assignee: true, project: true },
  });
  res.json(tasks);
});

app.post('/api/tasks', authenticate, requireAdmin, async (req, res) => {
  const { title, description, status, projectId, assigneeId, dueDate } = req.body;
  const task = await prisma.task.create({
    data: { title, description, status, projectId, assigneeId, dueDate: new Date(dueDate) },
  });
  res.json(task);
});

app.put('/api/tasks/:id', authenticate, async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  // Basic update (In real-world, verify assignee or admin)
  const task = await prisma.task.update({
    where: { id: parseInt(id) },
    data: { status },
  });
  res.json(task);
});

// 4. Users (for assignment)
app.get('/api/users', authenticate, async (req, res) => {
  const users = await prisma.user.findMany({ select: { id: true, name: true, role: true } });
  res.json(users);
});

// 5. Dashboard Stats
app.get('/api/dashboard', authenticate, async (req, res) => {
  try {
    const totalProjects = await prisma.project.count();
    const totalTasks = await prisma.task.count();
    const completedTasks = await prisma.task.count({ where: { status: 'Done' } });
    const overdueTasks = await prisma.task.count({
      where: {
        dueDate: { lt: new Date() },
        status: { not: 'Done' }
      }
    });

    res.json({ totalProjects, totalTasks, completedTasks, overdueTasks });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
