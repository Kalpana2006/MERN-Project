const express = require('express');
const router = express.Router();
const { createReview, getReviewsByBook } = require('../controllers/reviewController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, createReview);
router.get('/:bookId', getReviewsByBook);
module.exports = router;
