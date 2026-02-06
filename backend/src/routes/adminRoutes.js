const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getAllTodos,
  updateUserRole,
  getDashboardStats,
} = require('../controllers/adminController');
const authenticate = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(authorize('admin'));

router.get('/users', getAllUsers);
router.get('/todos', getAllTodos);
router.patch('/users/:userId/role', updateUserRole);
router.get('/stats', getDashboardStats);

module.exports = router;
