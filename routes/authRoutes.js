const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/auth/login', login);

// Protected routes
router.get('/auth/me', protect, getMe);

module.exports = router;
