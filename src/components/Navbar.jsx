import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Beaker, PlusSquare, BarChart2, Home } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/labs', label: 'Labs', icon: Beaker },
    { path: '/create', label: 'Create Experiment', icon: PlusSquare },
    { path: '/analytics', label: 'Analytics', icon: BarChart2 }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Activity size={24} color="#818cf8" />
          <span style={{ fontWeight: '700', color: '#f8fafc' }}>LabSim</span>
        </Link>
        <div className="navbar-links">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/labs' && location.pathname.startsWith('/lab/'));
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
