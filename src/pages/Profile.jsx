import { useState } from 'react';
import { User, Mail, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { authService } from '../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { isDark } = useTheme();
  const [name, setName] = useState(user?.name || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim() || name.length < 2) { toast.error('Name must be at least 2 characters'); return; }
    setLoading(true);
    try {
      const { data } = await authService.updateProfile({ name });
      updateUser(data.user);
      toast.success('Profile updated');
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  const card = isDark ? 'bg-gray-900 border border-gray-800 rounded-xl p-5' : 'bg-white border border-gray-200 rounded-xl p-5 shadow-sm';
  const heading = isDark ? 'text-white' : 'text-gray-900';
  const sub = isDark ? 'text-gray-500' : 'text-gray-400';
  const inputClass = isDark ? 'input-field' : 'input-field-light';

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className={`text-2xl font-bold ${heading} mb-6`}>Profile</h1>

      {/* Avatar section */}
      <div className={`${card} flex items-center gap-4 mb-4`}>
        <div className="w-14 h-14 bg-brand-500/20 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-brand-400 text-xl font-bold">{user?.name?.[0]?.toUpperCase()}</span>
        </div>
        <div>
          <p className={`font-semibold ${heading}`}>{user?.name}</p>
          <p className={`text-sm ${sub}`}>{user?.email}</p>
        </div>
      </div>

      {/* Edit form */}
      <div className={card}>
        <h2 className={`text-sm font-semibold ${heading} mb-4`}>Account details</h2>
        <div className="space-y-4">
          <div>
            <label className={`text-xs font-medium ${sub} block mb-1.5`}>Full name</label>
            <input className={inputClass} value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className={`text-xs font-medium ${sub} block mb-1.5`}>Email</label>
            <input className={`${inputClass} opacity-60 cursor-not-allowed`} value={user?.email} disabled />
            <p className={`text-xs mt-1 ${sub}`}>Email cannot be changed.</p>
          </div>
          <button onClick={handleSave} disabled={loading} className="btn-primary text-sm">
            {loading ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
