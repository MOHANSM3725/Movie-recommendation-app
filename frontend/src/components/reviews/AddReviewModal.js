import React, { useState } from 'react';
import Modal from '../common/Modal';
import StarRating from '../common/StarRating';
import { reviewAPI } from '../../services/api';
import { showToast } from '../../utils/toast';

const AddReviewModal = ({ isOpen, onClose, filmId, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      showToast('Please select a rating', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await reviewAPI.createReview(filmId, { rating, reviewText });
      showToast('Review added successfully!', 'success');
      onReviewAdded(response.data.data);
      onClose();
      setRating(0);
      setReviewText('');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to add review', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Write a Review">
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Your Rating
          </label>
          <div className="flex justify-center">
            <StarRating rating={rating} onRate={setRating} size="text-3xl" interactive />
          </div>
          <p className="text-center text-gray-400 mt-2">
            {rating === 0 ? 'Click to rate' : `You rated ${rating} star${rating > 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Your Review
          </label>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="input-field"
            rows="6"
            placeholder="Share your thoughts about this film..."
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {reviewText.length}/1000 characters
          </p>
        </div>

        <div className="flex justify-end space-x-4">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddReviewModal;