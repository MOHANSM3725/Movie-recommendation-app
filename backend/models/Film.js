const mongoose = require('mongoose');

const filmSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a film title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  genre: [{
    type: String,
    required: true,
    enum: [
      'Action', 'Adventure', 'Animation', 'Biography', 'Comedy',
      'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy',
      'Film-Noir', 'History', 'Horror', 'Music', 'Musical',
      'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller',
      'War', 'Western'
    ]
  }],
  director: {
    type: String,
    required: [true, 'Please provide director name']
  },
  cast: [{
    type: String
  }],
  releaseYear: {
    type: Number,
    required: [true, 'Please provide release year'],
    min: [1800, 'Year must be after 1800'],
    max: [new Date().getFullYear() + 5, 'Year cannot be too far in future']
  },
  duration: {
    type: Number,
    required: [true, 'Please provide film duration']
  },
  posterUrl: {
    type: String,
    default: 'https://via.placeholder.com/300x450?text=No+Poster'
  },
  trailerUrl: {
    type: String,
    default: ''
  },
  language: [{
    type: String,
    default: 'English'
  }],
  country: {
    type: String,
    default: 'USA'
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numberOfReviews: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

filmSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Film', filmSchema);