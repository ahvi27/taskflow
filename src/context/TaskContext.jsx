import { createContext, useContext, useState, useCallback } from 'react';
import { taskService } from '../services/api';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ status: '', category: '', priority: '', search: '' });

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await taskService.getAll({ ...filters, ...params });
      setTasks(data.tasks);
      setStats(data.stats);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createTask = async (taskData) => {
    try {
      const { data } = await taskService.create(taskData);
      setTasks(prev => [data.task, ...prev]);
      setStats(prev => ({ ...prev, total: prev.total + 1, pending: prev.pending + 1 }));
      toast.success('Task created');
      return data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
      throw err;
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const { data } = await taskService.update(id, updates);
      setTasks(prev => prev.map(t => t._id === id ? data.task : t));

      // Update stats if status changed
      if (updates.status !== undefined) {
        const oldTask = tasks.find(t => t._id === id);
        if (oldTask && oldTask.status !== updates.status) {
          setStats(prev => ({
            ...prev,
            completed: updates.status === 'completed' ? prev.completed + 1 : prev.completed - 1,
            pending: updates.status === 'pending' ? prev.pending + 1 : prev.pending - 1,
          }));
        }
      }

      toast.success('Task updated');
      return data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
      throw err;
    }
  };

  const deleteTask = async (id) => {
    const task = tasks.find(t => t._id === id);
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      setStats(prev => ({
        ...prev,
        total: prev.total - 1,
        completed: task?.status === 'completed' ? prev.completed - 1 : prev.completed,
        pending: task?.status === 'pending' ? prev.pending - 1 : prev.pending,
      }));
      toast.success('Task deleted');
    } catch (err) {
      toast.error('Failed to delete task');
      throw err;
    }
  };

  const toggleTask = (id) => {
    const task = tasks.find(t => t._id === id);
    if (task) updateTask(id, { status: task.status === 'completed' ? 'pending' : 'completed' });
  };

  return (
    <TaskContext.Provider value={{ tasks, stats, loading, filters, setFilters, fetchTasks, createTask, updateTask, deleteTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
