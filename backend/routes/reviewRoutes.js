const express = require('express');
const {
  getReviews,
  getReview,
  createReview,
  updateReview,
  deleteReview,
  getUserReviews,
  getMyReviews
} = require('../controllers/reviewController');

const router = express.Router({ mergeParams: true });

const { protect } = require('../middleware/auth');

router.route('/me').get(protect, getMyReviews);
router.route('/user/:userId').get(getUserReviews);

router
  .route('/')
  .get(getReviews)
  .post(protect, createReview);

router
  .route('/:id')
  .get(getReview)
  .put(protect, updateReview)
  .delete(protect, deleteReview);

module.exports = router;