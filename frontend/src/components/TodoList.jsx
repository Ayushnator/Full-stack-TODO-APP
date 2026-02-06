import TodoItem from './TodoItem';

export default function TodoList({ todos, loading, onEdit, onDelete, onToggle }) {
  if (loading) {
    return <div className="text-center py-8">Loading todos...</div>;
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No todos yet. Create one to get started! 🚀
      </div>
    );
  }

  // Sort todos: incomplete first, then by due date, then by creation date
  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Todos</h2>
      {sortedTodos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
