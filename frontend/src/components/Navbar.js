import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getPageTitle = () => {
    const map = {
      '/': { title: 'Home', subtitle: 'Resume Review Portal' },
      '/login': { title: 'Login', subtitle: 'Secure access to your portal' },
      '/register': { title: 'Create account', subtitle: 'Join the hiring workflow' },
      '/dashboard': { title: 'Dashboard', subtitle: 'Overview of your hiring activity' },
      '/resumes': { title: 'Resumes', subtitle: 'Upload and analyze CVs' },
      '/jobs': { title: 'Job Matching', subtitle: 'Find the best-fit roles' },
      '/reports': { title: 'Reports', subtitle: 'Track performance and progress' },
      '/admin': { title: 'Admin panel', subtitle: 'Operational controls' },
    };
    return map[location.pathname] || map['/dashboard'];
  };

  const pageInfo = getPageTitle();

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon"><i className="fas fa-file-alt"></i></div>
          <div>
            <h5>Resume Review Portal</h5>
          </div>
        </div>

        <div className="sidebar-links">
          <NavLink to="/" className="nav-link-item" end>
            <i className="fas fa-home"></i><span>Home</span>
          </NavLink>
          {user ? (
            <>
              <NavLink to="/resumes" className="nav-link-item">
                <i className="fas fa-file-alt"></i><span>Resumes</span>
              </NavLink>
              <NavLink to="/dashboard" className="nav-link-item">
                <i className="fas fa-chart-line"></i><span>Dashboard</span>
              </NavLink>
              <NavLink to="/jobs" className="nav-link-item">
                <i className="fas fa-briefcase"></i><span>Jobs</span>
              </NavLink>
              <NavLink to="/reports" className="nav-link-item">
                <i className="fas fa-chart-bar"></i><span>Reports</span>
              </NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" className="nav-link-item">
                  <i className="fas fa-user-shield"></i><span>Admin</span>
                </NavLink>
              )}
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link-item">
                <i className="fas fa-sign-in-alt"></i><span>Login</span>
              </NavLink>
              <NavLink to="/register" className="nav-link-item">
                <i className="fas fa-user-plus"></i><span>Register</span>
              </NavLink>
            </>
          )}
        </div>
      </aside>

      <div className="main-panel">
        <nav className="topbar">
          <button className="btn btn-light d-lg-none" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="fas fa-bars"></i>
          </button>
          <div>
            <h5 className="mb-0">{pageInfo.title}</h5>
            <small className="text-muted">{pageInfo.subtitle}</small>
          </div>

          <div className="topbar-actions">
            <button className="icon-btn"><i className="fas fa-bell"></i></button>
            {user ? (
              <>
                <div className="user-pill">
                  <div className="avatar">{user.name?.charAt(0) || 'U'}</div>
                  <div>
                    <strong>{user.name}</strong>
                    <div className="small text-muted">{user.email}</div>
                  </div>
                </div>
                <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">Sign in</Link>
            )}
          </div>
        </nav>

        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
