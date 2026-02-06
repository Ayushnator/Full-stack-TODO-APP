import { useState } from 'react';

export default function TodoForm({ onSubmit, initialData = null }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    dueDate: initialData?.dueDate?.split('T')[0] || '',
    category: initialData?.category || 'Non-Urgent',
  });

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    try {
      await onSubmit(formData);
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        category: 'Non-Urgent',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save todo');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h3 className="text-xl font-bold">
        {initialData ? 'Edit Todo' : 'Create New Todo'}
      </h3>

      {error && <div className="p-3 bg-red-100 text-red-700 rounded">{error}</div>}

      <div>
        <label className="block text-sm font-medium mb-1">Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          maxLength="100"
          placeholder="Enter todo title"
          className="input-field"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          maxLength="500"
          rows="3"
          placeholder="Enter todo description"
          className="input-field"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input-field"
          >
            <option value="Non-Urgent">Non-Urgent</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn-primary w-full">
        {initialData ? 'Update Todo' : 'Create Todo'}
      </button>
    </form>
  );
}
