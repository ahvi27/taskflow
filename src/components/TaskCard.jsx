import { useState } from 'react';
import { CheckCircle2, Circle, Pencil, Trash2, Calendar, Tag, AlertCircle } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import TaskModal from './TaskModal';

const PRIORITY_STYLES = {
  High: 'bg-red-500/10 text-red-400 border-red-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

const PRIORITY_STYLES_LIGHT = {
  High: 'bg-red-50 text-red-600 border-red-200',
  Medium: 'bg-yellow-50 text-yellow-600 border-yellow-200',
  Low: 'bg-blue-50 text-blue-600 border-blue-200',
};

const CATEGORY_STYLES = {
  Study: 'bg-purple-500/10 text-purple-400',
  Work: 'bg-blue-500/10 text-blue-400',
  Personal: 'bg-pink-500/10 text-pink-400',
  Other: 'bg-gray-500/10 text-gray-400',
};

const CATEGORY_STYLES_LIGHT = {
  Study: 'bg-purple-50 text-purple-600',
  Work: 'bg-blue-50 text-blue-600',
  Personal: 'bg-pink-50 text-pink-600',
  Other: 'bg-gray-100 text-gray-600',
};

export default function TaskCard({ task }) {
  const { toggleTask, deleteTask } = useTasks();
  const { isDark } = useTheme();
  const [editOpen, setEditOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status === 'pending' && !isToday(new Date(task.dueDate));
  const isDueToday = task.dueDate && isToday(new Date(task.dueDate));
  const isDone = task.status === 'completed';

  const handleDelete = async () => {
    setDeleting(true);
    try { await deleteTask(task._id); } finally { setDeleting(false); }
  };

  const cardBg = isDark
    ? `bg-gray-900 border ${isDone ? 'border-gray-800/50 opacity-60' : isOverdue ? 'border-red-800/40' : 'border-gray-800 hover:border-gray-700'}`
    : `bg-white border shadow-sm ${isDone ? 'border-gray-200/50 opacity-60' : isOverdue ? 'border-red-200' : 'border-gray-200 hover:border-gray-300'}`;

  return (
    <>
      <div className={`${cardBg} rounded-xl p-4 transition-all duration-200 animate-fade-in group`}>
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => toggleTask(task._id)}
            className={`mt-0.5 flex-shrink-0 transition-colors ${isDone ? 'text-brand-500' : isDark ? 'text-gray-600 hover:text-brand-400' : 'text-gray-400 hover:text-brand-500'}`}
          >
            {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className={`font-medium text-sm leading-snug ${isDone ? 'line-through text-gray-500' : isDark ? 'text-gray-100' : 'text-gray-800'}`}>
              {task.title}
            </p>
            {task.description && (
              <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {task.description}
              </p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
              <span className={`badge border text-xs ${isDark ? PRIORITY_STYLES[task.priority] : PRIORITY_STYLES_LIGHT[task.priority]}`}>
                {task.priority}
              </span>
              <span className={`badge text-xs ${isDark ? CATEGORY_STYLES[task.category] : CATEGORY_STYLES_LIGHT[task.category]}`}>
                <Tag size={9} className="mr-1" />
                {task.category}
              </span>
              {task.dueDate && (
                <span className={`badge text-xs flex items-center gap-1 ${
                  isOverdue ? 'bg-red-500/10 text-red-400' :
                  isDueToday ? 'bg-yellow-500/10 text-yellow-400' :
                  isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-500'
                }`}>
                  {isOverdue && <AlertCircle size={9} />}
                  <Calendar size={9} />
                  {format(new Date(task.dueDate), 'MMM d')}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className={`flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0`}>
            <button
              onClick={() => setEditOpen(true)}
              className={`p-1.5 rounded-md transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-500 hover:text-gray-300' : 'hover:bg-gray-100 text-gray-400 hover:text-gray-600'}`}
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className={`p-1.5 rounded-md transition-colors ${isDark ? 'hover:bg-red-500/10 text-gray-500 hover:text-red-400' : 'hover:bg-red-50 text-gray-400 hover:text-red-500'}`}
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>

      {editOpen && <TaskModal task={task} onClose={() => setEditOpen(false)} />}
    </>
  );
}
