import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { reviewAPI } from '../services/api';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';
import StarRating from '../components/common/StarRating';
import { formatDate } from '../utils/helpers';
import { showToast } from '../utils/toast';
import { FiStar, FiTrash2, FiFilm } from 'react-icons/fi';

const MyReviews = () => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMyReviews();
  }, []);

  const fetchMyReviews = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await reviewAPI.getMyReviews();
      setReviews(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      await reviewAPI.deleteReview(reviewId);
      showToast('Review deleted successfully', 'success');
      fetchMyReviews();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete review', 'error');
    }
  };

  if (loading) return <Loading fullScreen />;
  if (error) return <ErrorMessage message={error} onRetry={fetchMyReviews} />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <FiStar className="text-5xl text-red-600" />
          <h1 className="text-4xl md:text-5xl font-bold gradient-text">My Reviews</h1>
        </div>
        <p className="text-xl text-gray-400">
          You've written {reviews.length} review{reviews.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-20">
          <FiFilm className="text-6xl text-gray-700 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">No Reviews Yet</h3>
          <p className="text-gray-400 mb-6">
            Start exploring films and share your thoughts!
          </p>
          <Link to="/" className="btn-primary">
            Browse Films
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review._id} className="glass-effect rounded-xl overflow-hidden">
              <div className="md:flex">
                {/* Film Poster */}
                <Link
                  to={`/films/${review.film._id}`}
                  className="md:w-48 flex-shrink-0"
                >
                  <img
                    src={review.film.posterUrl}
                    alt={review.film.title}
                    className="w-full h-64 md:h-full object-cover hover:opacity-90 transition-opacity"
                  />
                </Link>

                {/* Review Content */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <Link
                        to={`/films/${review.film._id}`}
                        className="text-2xl font-bold text-white hover:text-red-500 transition-colors mb-2 block"
                      >
                        {review.film.title}
                      </Link>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <span>{review.film.releaseYear}</span>
                        <span>•</span>
                        <span>{review.film.director}</span>
                        <span>•</span>
                        <span className="flex flex-wrap gap-1">
                          {review.film.genre.slice(0, 3).map((g, i) => (
                            <span key={i} className="text-red-500">{g}</span>
                          )).reduce((prev, curr) => [prev, ', ', curr])}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="text-red-500 hover:text-red-400 transition-colors ml-4"
                    >
                      <FiTrash2 className="text-xl" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-3 mb-4">
                    <StarRating rating={review.rating} size="text-lg" />
                    <span className="text-gray-400 text-sm">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>

                  <p className="text-gray-300 leading-relaxed">{review.reviewText}</p>

                  {review.updatedAt !== review.createdAt && (
                    <p className="text-gray-500 text-xs mt-3">
                      Edited on {formatDate(review.updatedAt)}
                    </p>
                  )}

                  <div className="mt-4 pt-4 border-t border-dark-700">
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-gray-400">Film Rating: </span>
                        <span className="text-yellow-500 font-bold">
                          {review.film.averageRating.toFixed(1)}/5
                        </span>
                        <span className="text-gray-500 ml-2">
                          ({review.film.numberOfReviews} reviews)
                        </span>
                      </div>
                      <Link
                        to={`/films/${review.film._id}`}
                        className="text-red-500 hover:text-red-400 font-medium"
                      >
                        View Film →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReviews;