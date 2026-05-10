import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, X } from 'lucide-react';

const Projects = ({ user }) => {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  
  const [projectForm, setProjectForm] = useState({ name: '', description: '' });
  const [taskForm, setTaskForm] = useState({ title: '', description: '', status: 'To Do', assigneeId: '', dueDate: '' });
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => {
    fetchProjects();
  }, [user]);

  useEffect(() => {
    if (user.role === 'Admin') {
      const delayDebounceFn = setTimeout(() => {
        fetchUsers(userSearch);
      }, 300);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [user, userSearch]);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/projects', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async (search = '') => {
    try {
      const res = await axios.get(`http://localhost:3001/api/users?search=${search}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/projects', projectForm, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setIsProjectModalOpen(false);
      setProjectForm({ name: '', description: '' });
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/tasks', {
        ...taskForm,
        projectId: selectedProjectId,
        assigneeId: taskForm.assigneeId ? parseInt(taskForm.assigneeId) : null
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setIsTaskModalOpen(false);
      setTaskForm({ title: '', description: '', status: 'To Do', assigneeId: '', dueDate: '' });
      fetchProjects(); // Refresh to show new tasks in project
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="projects">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Projects & Tasks</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your team's projects and track progress.</p>
        </div>
        {user.role === 'Admin' && (
          <button className="btn btn-primary" style={{ width: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={() => setIsProjectModalOpen(true)}>
            <Plus size={20} /> New Project
          </button>
        )}
      </div>

      <div className="projects-list">
        {projects.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No projects available.</p>
        ) : (
          projects.map(project => (
            <div key={project.id} className="card">
              <div className="card-header">
                <div>
                  <h2 className="card-title">{project.name}</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{project.description}</p>
                </div>
                {user.role === 'Admin' && (
                  <button 
                    className="btn btn-primary" 
                    style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                    onClick={() => { setSelectedProjectId(project.id); setIsTaskModalOpen(true); }}
                  >
                    <Plus size={16} /> Add Task
                  </button>
                )}
              </div>
              
              <div className="task-list" style={{ marginTop: '1rem' }}>
                {project.tasks?.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No tasks in this project.</p>
                ) : (
                  project.tasks?.map(task => (
                    <div key={task.id} className="task-item">
                      <div>
                        <h4 style={{ fontWeight: 500 }}>{task.title}</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{task.description}</p>
                      </div>
                      <span className={`badge badge-${task.status.toLowerCase().replace(' ', '')}`}>{task.status}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Project Modal */}
      {isProjectModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2>Create New Project</h2>
              <button onClick={() => setIsProjectModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}><X /></button>
            </div>
            <form onSubmit={handleCreateProject}>
              <div className="input-group">
                <label className="input-label">Project Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({...projectForm, name: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <textarea 
                  className="input-field" 
                  rows="3"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Create Project</button>
            </form>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {isTaskModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2>Create New Task</h2>
              <button onClick={() => setIsTaskModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}><X /></button>
            </div>
            <form onSubmit={handleCreateTask}>
              <div className="input-group">
                <label className="input-label">Task Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({...taskForm, title: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <textarea 
                  className="input-field" 
                  rows="2"
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({...taskForm, description: e.target.value})}
                ></textarea>
              </div>
              <div className="input-group">
                <label className="input-label">Assignee</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Search user by name..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  style={{ marginBottom: '0.5rem' }}
                />
                <select 
                  className="input-field"
                  value={taskForm.assigneeId}
                  onChange={(e) => setTaskForm({...taskForm, assigneeId: e.target.value})}
                  required
                >
                  <option value="">Select User</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                  ))}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Due Date</label>
                <input 
                  type="date" 
                  className="input-field" 
                  value={taskForm.dueDate}
                  onChange={(e) => setTaskForm({...taskForm, dueDate: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Create Task</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
