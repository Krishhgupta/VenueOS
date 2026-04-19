import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, AlertTriangle, ChartBar, Settings, LogOut } from 'lucide-react';
import useStore from '../store/useStore';

export default function Sidebar() {
  const logout = useStore(state => state.logout);

  return (
    <div className="sidebar">
      <div className="logo-container">
        <div className="logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        </div>
        <div className="logo-text">VenueOS</div>
      </div>

      <nav className="nav-menu">
        <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={18} /><span>Ops Dashboard</span>
        </NavLink>
        <NavLink to="/crowd-flow" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users size={18} /><span>Crowd Flow</span>
        </NavLink>
        <NavLink to="/incidents" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <AlertTriangle size={18} /><span>Incidents</span>
        </NavLink>
        <NavLink to="/revenue" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <ChartBar size={18} /><span>Revenue Analytics</span>
        </NavLink>
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <nav className="nav-menu">
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={18} /><span>Settings</span>
          </NavLink>
          <button onClick={logout} className="nav-item" style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
            <LogOut size={18} /><span>Logout</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
