import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, LogOut } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <LayoutDashboard size={24} color="var(--accent-primary)" />
        TaskFlow
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Dashboard</Link>
        <Link to="/projects" className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`}>Projects</Link>
      </div>
      <div className="nav-user">
        <span style={{ fontWeight: 500 }}>{user.name} ({user.role})</span>
        <button onClick={onLogout} className="logout-btn">
          <LogOut size={16} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
