import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/hooks';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { todoService } from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showError, setShowError] = useState(true);

  // Fetch todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Auto-hide error message after 5 seconds
  useEffect(() => {
    if (error && showError) {
      const timer = setTimeout(() => {
        setShowError(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [error, showError]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoService.getTodos();
      setTodos(response.data.data);
      setError(null);
      setShowError(true);
    } catch (err) {
      setError('Failed to fetch todos');
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTodo) {
        const response = await todoService.updateTodo(editingTodo._id, formData);
        setTodos(todos.map((t) => (t._id === editingTodo._id ? response.data.data : t)));
        setEditingTodo(null);
      } else {
        const response = await todoService.createTodo(formData);
        setTodos([response.data.data, ...todos]);
      }
      setError(null);
      setShowError(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save todo');
      setShowError(true);
      throw err;
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) return;

    try {
      await todoService.deleteTodo(id);
      setTodos(todos.filter((t) => t._id !== id));
      setError(null);
      setShowError(true);
    } catch (err) {
      setError('Failed to delete todo');
      setShowError(true);
    }
  };

  const handleToggle = async (id, updates) => {
    try {
      const response = await todoService.updateTodo(id, updates);
      setTodos(todos.map((t) => (t._id === id ? response.data.data : t)));
      setError(null);
    } catch (err) {
      setError('Failed to update todo');
      setShowError(true);
    }
  };

  const filteredTodos =
    filter === 'completed'
      ? todos.filter((t) => t.completed)
      : filter === 'pending'
      ? todos.filter((t) => !t.completed)
      : todos;

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="container py-8">
      {error && showError && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded flex justify-between items-center animate-slide-down">
          <span>{error}</span>
          <button
            onClick={() => setShowError(false)}
            className="text-red-700 hover:text-red-900 font-bold text-lg"
            aria-label="Close error"
          >
            ✕
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column */}
        <div>
          <TodoForm
            onSubmit={handleCreateOrUpdate}
            initialData={editingTodo}
          />
          {editingTodo && (
            <button
              onClick={() => setEditingTodo(null)}
              className="btn-secondary w-full mt-4"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Todos Column */}
        <div className="lg:col-span-2">
          <div className="flex gap-2 mb-4">
            {['all', 'pending', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded font-medium capitalize transition ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {f === 'all' ? `All (${todos.length})` : `${f} (${todos.filter(t => f === 'completed' ? t.completed : !t.completed).length})`}
              </button>
            ))}
          </div>

          <TodoList
            todos={filteredTodos}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        </div>
      </div>
    </div>
  );
}
