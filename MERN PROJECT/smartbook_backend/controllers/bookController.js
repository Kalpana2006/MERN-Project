const asyncHandler = require('express-async-handler');
const Book = require('../models/Book');
const Review = require('../models/Review');

// GET /api/books
exports.getBooks = asyncHandler(async (req, res) => {
  const { search, category, sort } = req.query;
  const query = {};
  if (search) query.title = { $regex: search, $options: 'i' };
  if (category) query.category = category;
  const books = await Book.find(query).sort(sort === 'rating' ? { ratingAvg: -1 } : { createdAt: -1 });
  res.json(books);
});

// GET /api/books/:id
exports.getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) { res.status(404); throw new Error('Book not found'); }
  const reviews = await Review.find({ bookId: book._id }).populate('userId', 'name');
  res.json({ book, reviews });
});

// POST /api/books (admin)
exports.createBook = asyncHandler(async (req, res) => {
  const { title, author, category, description, price, coverImage } = req.body;
  const book = await Book.create({ title, author, category, description, price, coverImage });
  res.status(201).json(book);
});

// PUT /api/books/:id (admin)
exports.updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) { res.status(404); throw new Error('Book not found'); }
  Object.assign(book, req.body);
  await book.save();
  res.json(book);
});

// DELETE /api/books/:id (admin)
exports.deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) { res.status(404); throw new Error('Book not found'); }
  await book.remove();
  res.json({ message: 'Book removed' });
});
