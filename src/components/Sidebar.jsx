import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, User, Settings, LogOut, Zap, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ onClose }) {
  const { user, logout } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/login');
  };

  const linkClass = isDark ? 'sidebar-link' : 'sidebar-link-light';
  const bg = isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';

  return (
    <div className={`flex flex-col h-full ${bg} border-r`}>
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-gray-800/50">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
            <Zap size={14} className="text-white" fill="white" />
          </div>
          <span className={`font-bold text-lg tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>TaskFlow</span>
        </div>
        {onClose && (
          <button onClick={onClose} className={`p-1.5 rounded-lg ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}>
            <X size={16} />
          </button>
        )}
      </div>

      {/* User pill */}
      <div className="px-4 py-3 border-b border-gray-800/30">
        <div className={`flex items-center gap-3 p-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="w-7 h-7 bg-brand-500/20 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-brand-400 text-xs font-bold">{user?.name?.[0]?.toUpperCase()}</span>
          </div>
          <div className="min-w-0">
            <p className={`text-xs font-semibold truncate ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{user?.name}</p>
            <p className={`text-xs truncate ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) => `${linkClass}${isActive ? ' active' : ''}`}
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className={`px-3 py-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
        <button onClick={handleLogout} className={`${linkClass} w-full text-red-400 hover:text-red-300 hover:bg-red-500/10`}>
          <LogOut size={16} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
