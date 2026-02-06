const express = require('express');
const router = express.Router();
const {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} = require('../controllers/todoController');
const authenticate = require('../middleware/authMiddleware');
const {
  validateTodoCreation,
  validateTodoUpdate,
} = require('../utils/validators');

// All todo routes require authentication
router.use(authenticate);

router.post('/', validateTodoCreation, createTodo);
router.get('/', getTodos);
router.get('/:id', getTodoById);
router.put('/:id', validateTodoUpdate, updateTodo);
router.delete('/:id', deleteTodo);

module.exports = router;
