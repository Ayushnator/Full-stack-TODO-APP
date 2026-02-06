const Todo = require('../models/Todo');

// Create todo
exports.createTodo = async (req, res, next) => {
  try {
    const { title, description, dueDate, category } = req.body;

    const todo = new Todo({
      title,
      description,
      dueDate,
      category,
      user: req.user.userId,
    });

    await todo.save();

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

// Get todos (user: own todos, admin: all todos)
exports.getTodos = async (req, res, next) => {
  try {
    const query = req.user.role === 'user' ? { user: req.user.userId } : {};

    const todos = await Todo.find(query)
      .populate('user', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (error) {
    next(error);
  }
};

// Get single todo
exports.getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id).populate(
      'user',
      'username email'
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }

    // Check if user has permission to view
    if (
      req.user.role !== 'admin' &&
      todo.user._id.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this todo',
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

// Update todo (user: own todos, admin: any todo)
exports.updateTodo = async (req, res, next) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }

    // Check if user has permission to update
    if (
      req.user.role !== 'admin' &&
      todo.user.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this todo',
      });
    }

    // Update allowed fields
    const { title, description, dueDate, category, completed } = req.body;
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (dueDate !== undefined) todo.dueDate = dueDate;
    if (category !== undefined) todo.category = category;
    if (completed !== undefined) todo.completed = completed;

    await todo.save();

    res.status(200).json({
      success: true,
      message: 'Todo updated successfully',
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

// Delete todo (user: own todos, admin: any todo)
exports.deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }

    // Check if user has permission to delete
    if (
      req.user.role !== 'admin' &&
      todo.user.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this todo',
      });
    }

    await Todo.deleteOne({ _id: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
