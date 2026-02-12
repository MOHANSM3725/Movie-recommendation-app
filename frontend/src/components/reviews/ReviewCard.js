import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { formatDate } from '../../utils/helpers';
import StarRating from '../common/StarRating';
import { FiEdit2, FiTrash2, FiUser } from 'react-icons/fi';

const ReviewCard = ({ review, onEdit, onDelete }) => {
  const { user } = useContext(AuthContext);
  const isOwner = user && review.user._id === user.id;

  return (
    <div className="glass-effect rounded-xl p-6 mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center">
            {review.user.avatar ? (
              <img src={review.user.avatar} alt={review.user.name} className="w-full h-full rounded-full" />
            ) : (
              <FiUser className="text-white text-xl" />
            )}
          </div>
          <div>
            <h4 className="text-white font-semibold">{review.user.name}</h4>
            <p className="text-gray-400 text-sm">{formatDate(review.createdAt)}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <StarRating rating={review.rating} size="text-lg" />
          {isOwner && (
            <div className="flex space-x-2">
              {onEdit && (
                <button
                  onClick={() => onEdit(review)}
                  className="text-blue-500 hover:text-blue-400 transition-colors"
                >
                  <FiEdit2 />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(review._id)}
                  className="text-red-500 hover:text-red-400 transition-colors"
                >
                  <FiTrash2 />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="text-gray-300 leading-relaxed">{review.reviewText}</p>

      {review.updatedAt !== review.createdAt && (
        <p className="text-gray-500 text-xs mt-3">
          Edited on {formatDate(review.updatedAt)}
        </p>
      )}
    </div>
  );
};

export default ReviewCard;