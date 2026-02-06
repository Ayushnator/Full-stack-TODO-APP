const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getCurrentUser,
} = require('../controllers/authController');
const authenticate = require('../middleware/authMiddleware');
const {
  validateUserRegistration,
  validateUserLogin,
} = require('../utils/validators');

// Public routes
router.post('/register', validateUserRegistration, register);
router.post('/login', validateUserLogin, login);

// Protected routes
router.get('/me', authenticate, getCurrentUser);

module.exports = router;
