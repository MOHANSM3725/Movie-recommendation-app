const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  film: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Film',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  reviewText: {
    type: String,
    required: [true, 'Please provide a review'],
    maxlength: [1000, 'Review cannot be more than 1000 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent user from submitting multiple reviews for same film
reviewSchema.index({ film: 1, user: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.getAverageRating = async function(filmId) {
  const obj = await this.aggregate([
    {
      $match: { film: filmId }
    },
    {
      $group: {
        _id: '$film',
        averageRating: { $avg: '$rating' },
        numberOfReviews: { $sum: 1 }
      }
    }
  ]);

  try {
    await this.model('Film').findByIdAndUpdate(filmId, {
      averageRating: obj[0] ? obj[0].averageRating.toFixed(1) : 0,
      numberOfReviews: obj[0] ? obj[0].numberOfReviews : 0
    });
  } catch (error) {
    console.error(error);
  }
};

// Call getAverageRating after save
reviewSchema.post('save', function() {
  this.constructor.getAverageRating(this.film);
});

// Call getAverageRating after remove
reviewSchema.post('remove', function() {
  this.constructor.getAverageRating(this.film);
});

module.exports = mongoose.model('Review', reviewSchema);