import { useEffect, useState } from 'react';
import { Plus, Search, Filter, CheckSquare, X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const CATEGORIES = ['', 'Study', 'Work', 'Personal', 'Other'];
const PRIORITIES = ['', 'Low', 'Medium', 'High'];
const STATUSES = ['', 'pending', 'completed'];

export default function Tasks() {
  const { tasks, loading, filters, setFilters, fetchTasks } = useTasks();
  const { isDark } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => { fetchTasks(); }, [filters]);

  const activeFiltersCount = [filters.status, filters.category, filters.priority].filter(Boolean).length;

  const clearFilters = () => setFilters({ status: '', category: '', priority: '', search: '' });

  const inputClass = isDark ? 'input-field text-sm' : 'input-field-light text-sm';
  const heading = isDark ? 'text-white' : 'text-gray-900';
  const sub = isDark ? 'text-gray-500' : 'text-gray-400';
  const filterBg = isDark ? 'bg-gray-900 border border-gray-800 rounded-xl p-4 mb-4' : 'bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm';

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${heading}`}>Tasks</h1>
          <p className={`text-sm mt-0.5 ${sub}`}>{tasks.length} task{tasks.length !== 1 ? 's' : ''} shown</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={15} /> New task
        </button>
      </div>

      {/* Search + filter row */}
      <div className="flex gap-2 mb-3">
        <div className="relative flex-1">
          <Search size={14} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            className={`${inputClass} pl-9`}
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
          />
        </div>
        <button
          onClick={() => setShowFilters(v => !v)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
            isDark
              ? `border-gray-700 hover:border-gray-600 ${showFilters ? 'bg-brand-500/10 border-brand-500/40 text-brand-400' : 'bg-gray-900 text-gray-400'}`
              : `border-gray-200 hover:border-gray-300 ${showFilters ? 'bg-brand-50 border-brand-200 text-brand-600' : 'bg-white text-gray-500'}`
          }`}
        >
          <Filter size={14} />
          Filter
          {activeFiltersCount > 0 && (
            <span className="bg-brand-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{activeFiltersCount}</span>
          )}
        </button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className={`${filterBg} animate-slide-up`}>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={`text-xs font-medium ${sub} block mb-1.5`}>Status</label>
              <select className={inputClass} value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className={`text-xs font-medium ${sub} block mb-1.5`}>Category</label>
              <select className={inputClass} value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c || 'All'}</option>)}
              </select>
            </div>
            <div>
              <label className={`text-xs font-medium ${sub} block mb-1.5`}>Priority</label>
              <select className={inputClass} value={filters.priority} onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}>
                {PRIORITIES.map(p => <option key={p} value={p}>{p || 'All'}</option>)}
              </select>
            </div>
          </div>
          {activeFiltersCount > 0 && (
            <button onClick={clearFilters} className={`mt-3 text-xs flex items-center gap-1 ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}>
              <X size={11} /> Clear filters
            </button>
          )}
        </div>
      )}

      {/* Task list */}
      {loading ? (
        <div className="space-y-2">
          {[1,2,3,4].map(i => <div key={i} className={`h-20 rounded-xl animate-pulse ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`} />)}
        </div>
      ) : tasks.length === 0 ? (
        <div className={`rounded-xl border-2 border-dashed p-12 text-center ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <CheckSquare size={40} className={`mx-auto mb-3 ${isDark ? 'text-gray-700' : 'text-gray-300'}`} />
          <p className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>No tasks found</p>
          <p className={`text-sm mt-1 ${sub}`}>
            {activeFiltersCount > 0 || filters.search ? 'Try adjusting your filters or search.' : 'Create your first task to get started.'}
          </p>
          {!activeFiltersCount && !filters.search && (
            <button onClick={() => setModalOpen(true)} className="btn-primary text-sm mt-4 inline-flex items-center gap-1.5">
              <Plus size={14} /> Add task
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map(task => <TaskCard key={task._id} task={task} />)}
        </div>
      )}

      {modalOpen && <TaskModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
