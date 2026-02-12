import React, { useState, useEffect } from 'react';
import { filmAPI } from '../services/api';
import FilmGrid from '../components/films/FilmGrid';
import FilmFilters from '../components/films/FilmFilters';
import ErrorMessage from '../components/common/ErrorMessage';
import { showToast } from '../utils/toast';

const Home = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    genre: '',
    sort: '-createdAt',
  });

  useEffect(() => {
    fetchFilms();
  }, [filters]);

  const fetchFilms = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.genre) params.genre = filters.genre;
      if (filters.sort) params.sort = filters.sort;

      const response = await filmAPI.getAllFilms(params);
      setFilms(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch films');
      showToast('Failed to load films', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (error && !loading) {
    return <ErrorMessage message={error} onRetry={fetchFilms} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
          Discover Amazing Films
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Explore thousands of films, read reviews, and share your own ratings with the community
        </p>
      </div>

      {/* Filters */}
      <FilmFilters filters={filters} setFilters={setFilters} />

      {/* Films Grid */}
      <FilmGrid films={films} loading={loading} />
    </div>
  );
};

export default Home;