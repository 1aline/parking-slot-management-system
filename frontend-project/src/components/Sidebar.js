import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/profile', label: 'My Profile', icon: '👤' },
    { path: '/cars', label: 'Cars', icon: '🚗' },
    { path: '/slots', label: 'ParkingSlot', icon: '🅿' },
    { path: '/records', label: 'ParkingRecord', icon: '📋' },
    { path: '/payments', label: 'Payment', icon: '💰' },
    { path: '/reports', label: 'Reports', icon: '📊' },
  ];

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="w-64 bg-darkGrey-950 min-h-screen flex flex-col shadow-lg">
      <div className="p-5 border-b border-darkGrey-800">
        <h1 className="text-2xl font-bold text-darkGrey-400">SmartPark</h1>
        <p className="text-darkGrey-300 text-sm mt-1">Parking Management</p>
      </div>

      {user && (
        <div className="px-5 py-3 border-b border-darkGrey-800">
          <p className="text-darkGrey-100 text-sm font-medium truncate">{user.username}</p>
          <p className="text-darkGrey-400 text-xs truncate">{user.email}</p>
        </div>
      )}

      <nav className="flex-1 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 text-sm transition-colors duration-200 ${
                isActive
                  ? 'bg-darkGrey-600 text-white border-r-4 border-darkGrey-400'
                  : 'text-darkGrey-200 hover:bg-darkGrey-800 hover:text-white'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-darkGrey-800 p-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-3 text-sm transition-colors duration-200 rounded w-full text-darkGrey-200 hover:bg-darkGrey-800 hover:text-white"
        >
          <span className="text-lg">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;