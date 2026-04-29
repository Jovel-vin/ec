import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Beaker, PlusSquare, BarChart2, Home, Menu } from 'lucide-react';

export default function Sidebar({ isExpanded, setIsHovered, isMobileOpen, setIsMobileOpen }) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/labs', label: 'Labs', icon: Beaker },
    { path: '/create', label: 'Create', icon: PlusSquare },
    { path: '/generate', label: 'AI Generator', icon: Activity },
    { path: '/analytics', label: 'Analytics', icon: BarChart2 }
  ];

  return (
    <>
      {/* Mobile Toggle Button (Only visible on small screens when closed) */}
      {!isMobileOpen && (
        <button className="mobile-toggle" onClick={() => setIsMobileOpen(true)}>
          <Menu size={24} color="#f8fafc" />
        </button>
      )}

      <aside 
        className="sidebar"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="sidebar-container">
          
          <div className="sidebar-header">
            <Link to="/" className="sidebar-logo">
              <Activity size={28} color="#818cf8" style={{ minWidth: '28px' }} />
              {isExpanded && <span className="logo-text animate-fade-in">LabSim</span>}
            </Link>
          </div>

          <div className="sidebar-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path === '/labs' && location.pathname.startsWith('/lab/'));
              return (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  title={!isExpanded ? item.label : ''} // Tooltip when collapsed
                  onClick={() => setIsMobileOpen(false)} // Close on mobile navigation
                >
                  <Icon size={22} style={{ minWidth: '22px' }} />
                  {isExpanded && <span className="item-text animate-fade-in">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
