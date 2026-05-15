const express = require('express');
const router = express.Router();
const multer = require('multer');
const { startInterview, submitAnswer } = require('../controllers/interviewController');
const { protect } = require('../middlewares/authMiddleware');

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `interview-${req.user._id}-${Date.now()}.webm`);
    }
});

const upload = multer({ storage });

router.post('/start', protect, startInterview);
router.post('/:id/submit', protect, upload.single('video'), submitAnswer);

module.exports = router;
