const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String },
  category: { type: String },
  description: { type: String },
  price: { type: Number, default: 0 },
  coverImage: { type: String },
  ratingAvg: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Book', bookSchema);
