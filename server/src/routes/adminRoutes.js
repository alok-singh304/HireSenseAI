const express = require('express');
const router = express.Router();
const { getSystemAnalytics } = require('../controllers/adminController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.get('/analytics', protect, admin, getSystemAnalytics);

module.exports = router;
