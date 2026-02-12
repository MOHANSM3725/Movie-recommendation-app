import React from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiCalendar } from 'react-icons/fi';
import StarRating from '../common/StarRating';
import { formatDuration } from '../../utils/helpers';

const FilmCard = ({ film }) => {
  return (
    <Link to={`/films/${film._id}`} className="block">
      <div className="glass-effect rounded-xl overflow-hidden card-hover group">
        {/* Poster */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={film.posterUrl}
            alt={film.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Rating Badge */}
          {film.averageRating > 0 && (
            <div className="absolute top-3 right-3 bg-dark-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center space-x-1">
              <span className="text-yellow-500 font-bold text-lg">{film.averageRating}</span>
              <span className="text-gray-400 text-sm">/5</span>
            </div>
          )}

          {/* Genre Tags */}
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
            {film.genre.slice(0, 2).map((g, index) => (
              <span
                key={index}
                className="bg-red-600/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded"
              >
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-red-500 transition-colors">
            {film.title}
          </h3>
          
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {film.description}
          </p>

          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-1">
              <FiCalendar className="text-red-500" />
              <span>{film.releaseYear}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiClock className="text-red-500" />
              <span>{formatDuration(film.duration)}</span>
            </div>
          </div>

          {/* Star Rating */}
          <div className="flex items-center justify-between">
            <StarRating rating={film.averageRating} size="text-sm" />
            <span className="text-xs text-gray-500">{film.numberOfReviews} reviews</span>
          </div>

          {/* Director */}
          <div className="mt-3 pt-3 border-t border-dark-700">
            <p className="text-xs text-gray-500">
              Directed by <span className="text-gray-300 font-medium">{film.director}</span>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FilmCard;