import { useState, useEffect } from 'react';
import { adminService } from '../services/api';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('analytics');
  const [searchUser, setSearchUser] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, todosRes] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getAllUsers(),
        adminService.getAllTodos(),
      ]);
      setStats(statsRes.data.data);
      setUsers(usersRes.data.data);
      setTodos(todosRes.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await adminService.updateUserRole(userId, newRole);
      setUsers(
        users.map((u) =>
          u._id === userId ? { ...u, role: newRole } : u
        )
      );
    } catch (err) {
      setError('Failed to update user role');
    }
  };

  // Analytics calculations
  const getCompletionRate = () => {
    if (stats?.totalTodos === 0) return 0;
    return Math.round((stats.completedTodos / stats.totalTodos) * 100);
  };

  const getAverageUserTodos = () => {
    if (stats?.totalUsers === 0) return 0;
    return (stats.totalTodos / stats.totalUsers).toFixed(1);
  };

  const getUserActivity = (userId) => {
    return todos.filter((todo) => todo.user._id === userId).length;
  };

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(searchUser.toLowerCase()) ||
    user.email.toLowerCase().includes(searchUser.toLowerCase())
  );

  const filteredTodos = todos.filter((todo) => {
    if (filterCategory === 'completed') return todo.completed;
    if (filterCategory === 'pending') return !todo.completed;
    if (filterCategory === 'urgent') return todo.category === 'Urgent';
    return true;
  });

  if (loading) return <div className="text-center py-12"><div className="text-lg text-gray-600 animate-pulse">Loading admin dashboard...</div></div>;

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Admin Inspector Dashboard</h1>
        <p className="text-gray-500 mt-2">System monitoring and management center</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="font-bold">✕</button>
        </div>
      )}

      {/* Key Metrics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Users', value: stats.totalUsers, color: 'blue', icon: '👥' },
            { label: 'Total Todos', value: stats.totalTodos, color: 'green', icon: '📋' },
            { label: 'Completed', value: `${getCompletionRate()}%`, color: 'purple', icon: '✓' },
            { label: 'Pending', value: stats.pendingTodos, color: 'orange', icon: '⏳' },
            { label: 'Admins', value: stats.adminUsers, color: 'red', icon: '👑' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`card bg-${stat.color}-50 border-l-4 border-${stat.color}-500 hover:shadow-lg transition transform hover:scale-105`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm text-gray-600 font-medium">{stat.label}</h3>
                  <p className="text-3xl font-bold mt-2 text-gray-800">{stat.value}</p>
                </div>
                <div className="text-4xl">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* System Health & Analytics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Health Indicator */}
          <div className="card border-2 border-green-200">
            <h3 className="text-xl font-bold mb-4 text-green-700">System Health</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Completion Rate</span>
                  <span className="text-sm font-bold text-green-600">{getCompletionRate()}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-green-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${getCompletionRate()}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">User Participation</span>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.totalUsers > 0 ? Math.round((users.filter(u => getUserActivity(u._id) > 0).length / stats.totalUsers) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-blue-500 h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${stats.totalUsers > 0 ? Math.round((users.filter(u => getUserActivity(u._id) > 0).length / stats.totalUsers) * 100) : 0}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card border-2 border-blue-200">
            <h3 className="text-xl font-bold mb-4 text-blue-700">Quick Insights</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                <span className="font-medium">Avg Todos per User</span>
                <span className="font-bold text-lg text-blue-600">{getAverageUserTodos()}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                <span className="font-medium">Active Users</span>
                <span className="font-bold text-lg text-green-600">
                  {users.filter(u => getUserActivity(u._id) > 0).length}/{stats.totalUsers}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                <span className="font-medium">Pending Tasks</span>
                <span className="font-bold text-lg text-orange-600">{stats.pendingTodos}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                <span className="font-medium">Total Admins</span>
                <span className="font-bold text-lg text-purple-600">{stats.adminUsers}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
        {['analytics', 'users', 'todos'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium capitalize whitespace-nowrap transition ${
              activeTab === tab
                ? 'border-b-3 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab === 'analytics' ? '📊 Analytics' : tab === 'users' ? '👥 Users' : '📋 Todos'}
          </button>
        ))}
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && stats && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
              <h4 className="font-bold text-gray-700 mb-2">Total Todos</h4>
              <p className="text-3xl font-bold text-blue-600">{stats.totalTodos}</p>
              <div className="mt-4 text-sm text-gray-600">
                <p>✓ Completed: <span className="font-bold text-green-600">{stats.completedTodos}</span></p>
                <p>⏳ Pending: <span className="font-bold text-orange-600">{stats.pendingTodos}</span></p>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
              <h4 className="font-bold text-gray-700 mb-2">User Statistics</h4>
              <p className="text-3xl font-bold text-purple-600">{stats.totalUsers}</p>
              <div className="mt-4 text-sm text-gray-600">
                <p>Admins: <span className="font-bold text-red-600">{stats.adminUsers}</span></p>
                <p>Regular Users: <span className="font-bold text-blue-600">{stats.totalUsers - stats.adminUsers}</span></p>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-green-50 to-green-100">
              <h4 className="font-bold text-gray-700 mb-2">Performance</h4>
              <p className="text-3xl font-bold text-green-600">{getCompletionRate()}%</p>
              <div className="mt-4 text-sm text-gray-600">
                <p>Completion Rate</p>
                <p className="text-xs mt-2">of all todos are finished</p>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Task Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-gray-600 text-sm">Urgent Tasks</p>
                <p className="text-2xl font-bold text-red-600">{todos.filter(t => t.category === 'Urgent').length}</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-gray-600 text-sm">Non-Urgent</p>
                <p className="text-2xl font-bold text-blue-600">{todos.filter(t => t.category === 'Non-Urgent').length}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-gray-600 text-sm">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completedTodos}</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-gray-600 text-sm">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingTodos}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchUser}
              onChange={(e) => setSearchUser(e.target.value)}
              className="input-field flex-1"
            />
            <button
              onClick={() => setSearchUser('')}
              className="btn-secondary"
            >
              Clear
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-3 text-left font-bold">#</th>
                  <th className="border p-3 text-left font-bold">Username</th>
                  <th className="border p-3 text-left font-bold">Email</th>
                  <th className="border p-3 text-center font-bold">Todos</th>
                  <th className="border p-3 text-left font-bold">Role</th>
                  <th className="border p-3 text-center font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, idx) => (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-100 transition border-b"
                  >
                    <td className="border p-3 font-bold text-gray-600">{idx + 1}</td>
                    <td className="border p-3 font-medium">{user.username}</td>
                    <td className="border p-3 text-sm text-gray-600">{user.email}</td>
                    <td className="border p-3 text-center">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                        {getUserActivity(user._id)}
                      </span>
                    </td>
                    <td className="border p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          user.role === 'admin'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {user.role === 'admin' ? '👑 Admin' : '👤 User'}
                      </span>
                    </td>
                    <td className="border p-3 text-center">
                      <button
                        onClick={() =>
                          handleRoleChange(
                            user._id,
                            user.role === 'admin' ? 'user' : 'admin'
                          )
                        }
                        className={`btn-sm font-bold transition ${
                          user.role === 'admin'
                            ? 'bg-orange-500 hover:bg-orange-600 text-white'
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                      >
                        {user.role === 'admin' ? '⬇ Demote' : '⬆ Promote'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredUsers.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No users found matching your search
              </div>
            )}
          </div>
        </div>
      )}

      {/* Todos Tab */}
      {activeTab === 'todos' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="input-field"
            >
              <option value="all">All Todos</option>
              <option value="completed">✓ Completed</option>
              <option value="pending">⏳ Pending</option>
              <option value="urgent">🔴 Urgent</option>
            </select>
            <button
              onClick={() => setFilterCategory('all')}
              className="btn-secondary"
            >
              Reset
            </button>
          </div>

          <div className="grid gap-4">
            {filteredTodos.length > 0 ? (
              filteredTodos.map((todo) => (
                <div
                  key={todo._id}
                  className={`card border-l-4 ${
                    todo.completed ? 'border-green-500 bg-green-50' : 'border-orange-500 bg-orange-50'
                  } hover:shadow-lg transition`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg">
                          {todo.completed ? '✓' : '○'} {todo.title}
                        </h3>
                        <span
                          className={`px-2 py-1 rounded text-xs font-bold ${
                            todo.category === 'Urgent'
                              ? 'bg-red-200 text-red-700'
                              : 'bg-blue-200 text-blue-700'
                          }`}
                        >
                          {todo.category}
                        </span>
                      </div>
                      {todo.description && (
                        <p className="text-gray-600 text-sm mb-2">{todo.description}</p>
                      )}
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>👤 {todo.user.username}</span>
                        <span>📧 {todo.user.email}</span>
                        {todo.dueDate && (
                          <span>📅 {new Date(todo.dueDate).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ml-4 ${
                        todo.completed
                          ? 'bg-green-200 text-green-700'
                          : 'bg-yellow-200 text-yellow-700'
                      }`}
                    >
                      {todo.completed ? '✓ Completed' : '⏳ Pending'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                No todos found for this filter
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
