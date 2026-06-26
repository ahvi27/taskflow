import { Sun, Moon, Trash2, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Settings() {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const card = isDark ? 'bg-gray-900 border border-gray-800 rounded-xl p-5' : 'bg-white border border-gray-200 rounded-xl p-5 shadow-sm';
  const heading = isDark ? 'text-white' : 'text-gray-900';
  const sub = isDark ? 'text-gray-500' : 'text-gray-400';
  const divider = isDark ? 'border-gray-800' : 'border-gray-200';

  const handleTheme = async () => {
    const newTheme = isDark ? 'light' : 'dark';
    toggleTheme();
    try {
      const { data } = await authService.updateProfile({ theme: newTheme });
      updateUser(data.user);
    } catch {}
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/login');
  };

  const Row = ({ icon: Icon, label, desc, action }) => (
    <div className={`flex items-center justify-between py-4 border-b last:border-0 ${divider}`}>
      <div className="flex items-center gap-3">
        <Icon size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
        <div>
          <p className={`text-sm font-medium ${heading}`}>{label}</p>
          {desc && <p className={`text-xs mt-0.5 ${sub}`}>{desc}</p>}
        </div>
      </div>
      {action}
    </div>
  );

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className={`text-2xl font-bold ${heading} mb-6`}>Settings</h1>

      <div className={`${card} mb-4`}>
        <h2 className={`text-xs font-semibold uppercase tracking-wider ${sub} mb-2`}>Appearance</h2>
        <Row
          icon={isDark ? Moon : Sun}
          label="Theme"
          desc={`Currently ${isDark ? 'dark' : 'light'} mode`}
          action={
            <button onClick={handleTheme} className={`relative w-11 h-6 rounded-full transition-colors ${isDark ? 'bg-brand-500' : 'bg-gray-300'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${isDark ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          }
        />
      </div>

      <div className={`${card} mb-4`}>
        <h2 className={`text-xs font-semibold uppercase tracking-wider ${sub} mb-2`}>Account</h2>
        <Row
          icon={LogOut}
          label="Sign out"
          desc="Sign out of your account on this device"
          action={
            <button onClick={handleLogout} className="text-sm text-red-400 hover:text-red-300 font-medium transition-colors">
              Sign out
            </button>
          }
        />
      </div>

      <div className={`${card}`}>
        <h2 className={`text-xs font-semibold uppercase tracking-wider ${sub} mb-2`}>About</h2>
        <div className={`py-3 text-sm ${sub}`}>
          <p>TaskFlow v1.0.0</p>
          <p className="mt-0.5 text-xs">Built with React, Node.js, MongoDB</p>
        </div>
      </div>
    </div>
  );
}
