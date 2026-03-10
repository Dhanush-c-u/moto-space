// ============================================
// MOTO SPACE — Admin Routes (Protected)
// ============================================

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  login,
  getSubscribers,
  getMessages,
  getStats
} = require('../controllers/adminController');

// Public
router.post('/login', login);

// Protected — require JWT
router.get('/subscribers', auth, getSubscribers);
router.get('/messages',    auth, getMessages);
router.get('/stats',       auth, getStats);

module.exports = router;
