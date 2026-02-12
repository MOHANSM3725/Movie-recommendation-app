import React from 'react';
import FilmCard from './FilmCard';
import Loading from '../common/Loading';
import { FiFilm } from 'react-icons/fi';

const FilmGrid = ({ films, loading }) => {
  if (loading) {
    return <Loading />;
  }

  if (!films || films.length === 0) {
    return (
      <div className="text-center py-20">
        <FiFilm className="text-6xl text-gray-700 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">No Films Found</h3>
        <p className="text-gray-400">Try adjusting your filters or check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {films.map((film) => (
        <FilmCard key={film._id} film={film} />
      ))}
    </div>
  );
};

export default FilmGrid;