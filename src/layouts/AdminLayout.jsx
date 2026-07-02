import React from 'react';
import { Navigate, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiFolder, FiStar, FiBriefcase, FiMail, FiLogOut, FiAward } from 'react-icons/fi';

const AdminLayout = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <FiHome /> },
    { name: 'Projects', path: '/admin/projects', icon: <FiFolder /> },
    { name: 'Experience', path: '/admin/experience', icon: <FiBriefcase /> },
    { name: 'Skills', path: '/admin/skills', icon: <FiStar /> },
    { name: 'Certificates', path: '/admin/certificates', icon: <FiAward /> },
    { name: 'Messages', path: '/admin/messages', icon: <FiMail /> },
  ];

  return (
    <div className="flex h-screen bg-surface">
      {/* Sidebar */}
      <aside className="w-64 bg-background border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-primary">Admin Panel</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            return (
              <Link 
                key={item.name} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-textSecondary hover:bg-gray-50 hover:text-primary'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-500 font-medium rounded-xl hover:bg-red-50 transition-colors"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header for Mobile */}
        <header className="h-16 bg-background border-b border-gray-200 flex items-center justify-between px-6 md:hidden">
          <span className="text-lg font-bold text-primary">Admin</span>
          <button onClick={handleLogout} className="text-red-500"><FiLogOut size={20}/></button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
