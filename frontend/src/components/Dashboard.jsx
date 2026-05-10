import { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle2, Clock, AlertCircle, Briefcase } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalProjects: 0, totalTasks: 0, completedTasks: 0, overdueTasks: 0 });
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    fetchDashboard();
    fetchTasks();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/dashboard', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/tasks', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      await axios.put(`http://localhost:3001/api/tasks/${taskId}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchTasks();
      fetchDashboard();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa' }}>
            <Briefcase size={24} />
          </div>
          <div className="stat-info">
            <h3>Total Projects</h3>
            <p>{stats.totalProjects}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa' }}>
            <LayoutDashboard size={24} />
          </div>
          <div className="stat-info">
            <h3>Total Tasks</h3>
            <p>{stats.totalTasks}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }}>
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <h3>Completed Tasks</h3>
            <p>{stats.completedTasks}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#f87171' }}>
            <AlertCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>Overdue Tasks</h3>
            <p>{stats.overdueTasks}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Tasks</h2>
        </div>
        <div className="task-list">
          {tasks.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No tasks available.</p>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="task-item">
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{task.title}</h3>
                  <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <span>Project: {task.project?.name}</span>
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <select 
                    className="input-field" 
                    style={{ width: 'auto', padding: '0.5rem' }}
                    value={task.status}
                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                  <span className={`badge badge-${task.status.toLowerCase().replace(' ', '')}`}>
                    {task.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Also import missing icon
import { LayoutDashboard } from 'lucide-react';
export default Dashboard;
