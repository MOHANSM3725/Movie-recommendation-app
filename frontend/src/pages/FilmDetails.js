import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { filmAPI, reviewAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';
import StarRating from '../components/common/StarRating';
import ReviewCard from '../components/reviews/ReviewCard';
import AddReviewModal from '../components/reviews/AddReviewModal';
import { showToast } from '../utils/toast';
import { formatDuration, formatDate } from '../utils/helpers';
import { FiClock, FiCalendar, FiGlobe, FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';

const FilmDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isProducer } = useContext(AuthContext);
  const [film, setFilm] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [userReview, setUserReview] = useState(null);

  useEffect(() => {
    fetchFilmAndReviews();
  }, [id]);

  const fetchFilmAndReviews = async () => {
    setLoading(true);
    setError(null);

    try {
      const [filmResponse, reviewsResponse] = await Promise.all([
        filmAPI.getFilm(id),
        reviewAPI.getFilmReviews(id),
      ]);

      setFilm(filmResponse.data.data);
      setReviews(reviewsResponse.data.data);

      if (user) {
        const existingReview = reviewsResponse.data.data.find(
          (r) => r.user._id === user.id
        );
        setUserReview(existingReview);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch film details');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFilm = async () => {
    if (!window.confirm('Are you sure you want to delete this film?')) return;

    try {
      await filmAPI.deleteFilm(id);
      showToast('Film deleted successfully', 'success');
      navigate('/');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete film', 'error');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      await reviewAPI.deleteReview(reviewId);
      showToast('Review deleted successfully', 'success');
      fetchFilmAndReviews();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete review', 'error');
    }
  };

  const handleReviewAdded = () => {
    fetchFilmAndReviews();
  };

  if (loading) return <Loading fullScreen />;
  if (error) return <ErrorMessage message={error} onRetry={fetchFilmAndReviews} />;
  if (!film) return <ErrorMessage message="Film not found" />;

  const isOwner = user && film.addedBy._id === user.id;

  return (
    <div className="min-h-screen">
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={film.posterUrl}
            alt={film.title}
            className="w-full h-full object-cover blur-sm scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-dark-900/40"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-end w-full">
            <div className="flex-shrink-0">
              <img
                src={film.posterUrl}
                alt={film.title}
                className="w-48 md:w-64 rounded-xl shadow-2xl border-4 border-dark-700"
              />
            </div>

            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {film.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <StarRating rating={film.averageRating} size="text-xl" />
                  <span className="text-white font-bold text-xl">
                    {film.averageRating.toFixed(1)}
                  </span>
                  <span className="text-gray-400">({film.numberOfReviews} reviews)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-gray-300">
                <div className="flex items-center space-x-2">
                  <FiCalendar className="text-red-500" />
                  <span>{film.releaseYear}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FiClock className="text-red-500" />
                  <span>{formatDuration(film.duration)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FiGlobe className="text-red-500" />
                  <span>{Array.isArray(film.language) ? film.language.join(', ') : film.language}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {film.genre.map((g) => (
                  <span
                    key={g}
                    className="bg-red-600/90 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-4 mb-8">
              {isAuthenticated && !userReview && (
                <button
                  onClick={() => setShowReviewModal(true)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <FiPlus />
                  <span>Write a Review</span>
                </button>
              )}

              {isProducer && isOwner && (
                <>
                  <button
                    onClick={() => navigate(`/edit-film/${id}`)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <FiEdit2 />
                    <span>Edit Film</span>
                  </button>
                  <button
                    onClick={handleDeleteFilm}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-all duration-300 flex items-center space-x-2"
                  >
                    <FiTrash2 />
                    <span>Delete Film</span>
                  </button>
                </>
              )}
            </div>

            <div className="glass-effect rounded-xl p-6 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{film.description}</p>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Reviews ({reviews.length})
              </h2>

              {reviews.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-400 mb-4">No reviews yet</p>
                  {isAuthenticated && (
                    <button
                      onClick={() => setShowReviewModal(true)}
                      className="btn-primary"
                    >
                      Be the first to review
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review._id}
                      review={review}
                      onDelete={handleDeleteReview}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="glass-effect rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Director</p>
                  <p className="text-white font-medium">{film.director}</p>
                </div>

                {film.cast && film.cast.length > 0 && (
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Cast</p>
                    <p className="text-white">{film.cast.join(', ')}</p>
                  </div>
                )}

                <div>
                  <p className="text-gray-400 text-sm mb-1">Language(s)</p>
                  <p className="text-white">
                    {Array.isArray(film.language) ? film.language.join(', ') : film.language}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-1">Country</p>
                  <p className="text-white">{film.country}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-1">Added By</p>
                  <p className="text-white font-medium">{film.addedBy.name}</p>
                  <p className="text-gray-400 text-xs capitalize">{film.addedBy.role}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-1">Added On</p>
                  <p className="text-white text-sm">{formatDate(film.createdAt)}</p>
                </div>
              </div>
            </div>

            {film.trailerUrl && (
              <div className="glass-effect rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Trailer</h3>
                <a
                  href={film.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center block"
                >
                  Watch Trailer
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        filmId={id}
        onReviewAdded={handleReviewAdded}
      />
    </div>
  );
};

export default FilmDetails;