import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['Study', 'Work', 'Personal', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];

export default function TaskModal({ task, onClose }) {
  const { createTask, updateTask } = useTasks();
  const { isDark } = useTheme();
  const isEdit = !!task;

  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    category: task?.category || 'Other',
    priority: task?.priority || 'Medium',
    dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError('Title is required'); return; }
    setLoading(true);
    setError('');
    try {
      if (isEdit) {
        await updateTask(task._id, form);
      } else {
        await createTask(form);
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const overlay = 'fixed inset-0 z-50 flex items-center justify-center p-4';
  const modal = isDark ? 'bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-md shadow-2xl animate-scale-in' : 'bg-white border border-gray-200 rounded-2xl w-full max-w-md shadow-2xl animate-scale-in';
  const inputClass = isDark ? 'input-field' : 'input-field-light';
  const label = isDark ? 'text-xs font-medium text-gray-400 mb-1 block' : 'text-xs font-medium text-gray-600 mb-1 block';

  return (
    <div className={overlay}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={modal} style={{ position: 'relative' }}>
        {/* Header */}
        <div className={`flex items-center justify-between px-5 py-4 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <h2 className={`font-semibold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {isEdit ? 'Edit task' : 'New task'}
          </h2>
          <button onClick={onClose} className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <div className="px-5 py-4 space-y-4">
          {error && <p className="text-red-400 text-xs bg-red-500/10 px-3 py-2 rounded-lg">{error}</p>}

          <div>
            <label className={label}>Title *</label>
            <input className={inputClass} placeholder="What needs to be done?" value={form.title} onChange={set('title')} autoFocus />
          </div>

          <div>
            <label className={label}>Description</label>
            <textarea className={`${inputClass} resize-none`} rows={3} placeholder="Add more details..." value={form.description} onChange={set('description')} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Category</label>
              <select className={inputClass} value={form.category} onChange={set('category')}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={label}>Priority</label>
              <select className={inputClass} value={form.priority} onChange={set('priority')}>
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className={label}>Due date</label>
            <input type="date" className={inputClass} value={form.dueDate} onChange={set('dueDate')} />
          </div>
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-2 px-5 py-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <button onClick={onClose} className={isDark ? 'btn-ghost text-sm' : 'btn-ghost-light text-sm'}>Cancel</button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary text-sm">
            {loading ? 'Saving...' : isEdit ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </div>
    </div>
  );
}
