export default function TodoItem({ todo, onEdit, onDelete, onToggle }) {
  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <div
      className={`card border-l-4 transition ${
        todo.category === 'Urgent' ? 'border-red-500' : 'border-blue-500'
      } ${todo.completed ? 'opacity-60' : ''}`}
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo._id, { completed: !todo.completed })}
              className="w-5 h-5 cursor-pointer"
            />
            <h4
              className={`text-lg font-semibold ${
                todo.completed ? 'line-through text-gray-500' : ''
              }`}
            >
              {todo.title}
            </h4>
          </div>

          {todo.description && (
            <p className="text-gray-600 mt-2 ml-8">{todo.description}</p>
          )}

          <div className="flex gap-3 mt-3 ml-8 text-sm text-gray-500">
            {todo.dueDate && (
              <span className={isOverdue ? 'text-red-500 font-semibold' : ''}>
                📅 {new Date(todo.dueDate).toLocaleDateString()}
                {isOverdue && ' (Overdue)'}
              </span>
            )}
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              todo.category === 'Urgent'
                ? 'bg-red-100 text-red-700'
                : 'bg-blue-100 text-blue-700'
            }`}>
              {todo.category}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(todo)}
            className="btn btn-secondary btn-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo._id)}
            className="btn btn-danger btn-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
