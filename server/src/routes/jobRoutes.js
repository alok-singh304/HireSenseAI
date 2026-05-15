const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../controllers/jobController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/recommend', protect, getRecommendations);

module.exports = router;
