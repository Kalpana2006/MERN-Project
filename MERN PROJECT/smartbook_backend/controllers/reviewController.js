const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Book = require('../models/Book');

exports.createReview = asyncHandler(async (req, res) => {
  const { bookId, reviewText, rating } = req.body;
  const userId = req.user._id;
  const existing = await Review.findOne({ bookId, userId });
  if (existing) { res.status(400); throw new Error('You already reviewed this book'); }
  const review = await Review.create({ bookId, userId, reviewText, rating });
  // update book ratingAvg (simple avg)
  const allReviews = await Review.find({ bookId });
  const sum = allReviews.reduce((sum, r) => sum + r.rating, 0) + (rating || 0);
  const avg = sum / (allReviews.length + 1);
  await Book.findByIdAndUpdate(bookId, { ratingAvg: avg });
  res.status(201).json(review);
});

exports.getReviewsByBook = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ bookId: req.params.bookId }).populate('userId', 'name');
  res.json(reviews);
});
