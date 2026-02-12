import React from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { GENRES } from '../../utils/helpers';

const FilmFilters = ({ filters, setFilters }) => {
  const handleSearchChange = (e) => {
    setFilters({ ...filters, search: e.target.value });
  };

  const handleGenreChange = (e) => {
    setFilters({ ...filters, genre: e.target.value });
  };

  const handleSortChange = (e) => {
    setFilters({ ...filters, sort: e.target.value });
  };

  return (
    <div className="glass-effect rounded-xl p-6 mb-8">
      <div className="flex items-center space-x-2 mb-6">
        <FiFilter className="text-red-500 text-xl" />
        <h2 className="text-xl font-bold text-white">Filter Films</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search films..."
            value={filters.search}
            onChange={handleSearchChange}
            className="input-field pl-10"
          />
        </div>

        {/* Genre Filter */}
        <div>
          <select
            value={filters.genre}
            onChange={handleGenreChange}
            className="input-field"
          >
            <option value="">All Genres</option>
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <select
            value={filters.sort}
            onChange={handleSortChange}
            className="input-field"
          >
            <option value="-createdAt">Newest First</option>
            <option value="createdAt">Oldest First</option>
            <option value="-averageRating">Highest Rated</option>
            <option value="averageRating">Lowest Rated</option>
            <option value="title">Title (A-Z)</option>
            <option value="-title">Title (Z-A)</option>
            <option value="-releaseYear">Release Year (New)</option>
            <option value="releaseYear">Release Year (Old)</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilmFilters;