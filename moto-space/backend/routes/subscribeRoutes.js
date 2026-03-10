// ============================================
// MOTO SPACE — Subscribe Routes
// ============================================

const express = require('express');
const router = express.Router();
const { subscribe, unsubscribe } = require('../controllers/subscribeController');

router.post('/', subscribe);
router.post('/unsubscribe', unsubscribe);

module.exports = router;
