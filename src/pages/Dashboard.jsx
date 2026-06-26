import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Clock, TrendingUp, ListTodo, Plus, ArrowRight } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import StatsCard from '../components/StatsCard';
import TaskCard from '../components/TaskCard';

export default function Dashboard() {
  const { tasks, stats, loading, fetchTasks } = useTasks();
  const { user } = useAuth();
  const { isDark } = useTheme();

  useEffect(() => { fetchTasks(); }, []);

  const productivity = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const recent = tasks.filter(t => t.status === 'pending').slice(0, 5);
  const overdueTasks = tasks.filter(t => {
    if (!t.dueDate || t.status === 'completed') return false;
    return new Date(t.dueDate) < new Date();
  });

  const heading = isDark ? 'text-white' : 'text-gray-900';
  const sub = isDark ? 'text-gray-500' : 'text-gray-400';
  const sectionTitle = `text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-3`;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-2xl font-bold ${heading}`}>
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className={`mt-1 text-sm ${sub}`}>
          {stats.pending > 0 ? `You have ${stats.pending} task${stats.pending !== 1 ? 's' : ''} left to complete.` : 'All caught up — great work!'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <StatsCard icon={ListTodo} label="Total" value={stats.total} color="blue" />
        <StatsCard icon={CheckSquare} label="Completed" value={stats.completed} color="green" />
        <StatsCard icon={Clock} label="Pending" value={stats.pending} color="yellow" />
        <StatsCard icon={TrendingUp} label="Productivity" value={`${productivity}%`} color="brand" sub="completion rate" />
      </div>

      {/* Progress bar */}
      {stats.total > 0 && (
        <div className={`rounded-xl p-4 mb-8 ${isDark ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200 shadow-sm'}`}>
          <div className="flex justify-between items-center mb-2">
            <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Overall progress</span>
            <span className={`text-xs font-bold ${isDark ? 'text-brand-400' : 'text-brand-600'}`}>{productivity}%</span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <div
              className="h-full bg-brand-500 rounded-full transition-all duration-700"
              style={{ width: `${productivity}%` }}
            />
          </div>
          <p className={`text-xs mt-2 ${sub}`}>{stats.completed} of {stats.total} tasks completed</p>
        </div>
      )}

      {/* Overdue warning */}
      {overdueTasks.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6">
          <p className="text-red-400 text-sm font-medium">⚠ {overdueTasks.length} overdue task{overdueTasks.length !== 1 ? 's' : ''}</p>
          <p className="text-red-400/70 text-xs mt-0.5">These are past their due date and still pending.</p>
        </div>
      )}

      {/* Pending tasks preview */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className={sectionTitle}>Pending tasks</h2>
          <Link to="/tasks" className={`text-xs flex items-center gap-1 ${isDark ? 'text-brand-400 hover:text-brand-300' : 'text-brand-600 hover:text-brand-700'}`}>
            View all <ArrowRight size={12} />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[1,2,3].map(i => (
              <div key={i} className={`h-16 rounded-xl animate-pulse ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`} />
            ))}
          </div>
        ) : recent.length === 0 ? (
          <div className={`rounded-xl border-2 border-dashed p-8 text-center ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
            <CheckSquare size={32} className={`mx-auto mb-2 ${isDark ? 'text-gray-700' : 'text-gray-300'}`} />
            <p className={`text-sm font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No pending tasks</p>
            <p className={`text-xs mt-1 ${sub}`}>Add your first task to get started.</p>
            <Link to="/tasks" className="inline-flex items-center gap-1.5 mt-4 btn-primary text-sm">
              <Plus size={14} /> Add task
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recent.map(task => <TaskCard key={task._id} task={task} />)}
          </div>
        )}
      </div>
    </div>
  );
}
