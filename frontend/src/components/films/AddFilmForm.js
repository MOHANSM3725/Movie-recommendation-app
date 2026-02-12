import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { filmAPI } from '../../services/api';
import { showToast } from '../../utils/toast';

import { FiFilm } from 'react-icons/fi';
import { GENRES, LANGUAGES } from '../../utils/helpers';

const AddFilmForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    genre: [],
    director: '',
    cast: '',
    releaseYear: new Date().getFullYear(),
    duration: '',
    posterUrl: '',
    trailerUrl: '',
    language: [],
    country: 'USA',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGenreChange = (e) => {
    const options = e.target.options;
    const selectedGenres = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedGenres.push(options[i].value);
      }
    }
    setFormData({ ...formData, genre: selectedGenres });
  };

const handleLanguageChange = (e) => {
  const options = e.target.options;
  const selectedLanguages = [];
  for (let i = 0; i < options.length; i++) {
    if (options[i].selected) {
      selectedLanguages.push(options[i].value);
    }
  }
  setFormData({ ...formData, language: selectedLanguages });
};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        cast: formData.cast.split(',').map((c) => c.trim()),
        duration: parseInt(formData.duration),
        releaseYear: parseInt(formData.releaseYear),
      };

      await filmAPI.createFilm(submitData);
      showToast('Film added successfully!', 'success');
      navigate('/');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to add film', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
  
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <FiFilm className="text-4xl text-red-600" />
          <h1 className="text-4xl font-bold gradient-text">Add New Film</h1>
        </div>
        <p className="text-gray-400">Share your film with the CineVerse community</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-effect rounded-xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Film Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input-field"
              placeholder="The Shawshank Redemption"
              required
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              rows="4"
              placeholder="Brief plot summary..."
              required
            />
          </div>

          {/* Genre */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Genres * (Hold Ctrl/Cmd to select multiple)
            </label>
            <select
              multiple
              value={formData.genre}
              onChange={handleGenreChange}
              className="input-field h-32"
              required
            >
              {GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Selected: {formData.genre.join(', ') || 'None'}
            </p>
          </div>

          {/* Director */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Director *
            </label>
            <input
              type="text"
              name="director"
              value={formData.director}
              onChange={handleChange}
              className="input-field"
              placeholder="Frank Darabont"
              required
            />
          </div>

          {/* Release Year */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Release Year *
            </label>
            <input
              type="number"
              name="releaseYear"
              value={formData.releaseYear}
              onChange={handleChange}
              className="input-field"
              min="1800"
              max={new Date().getFullYear() + 5}
              required
            />
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Duration (minutes) *
            </label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="input-field"
              placeholder="142"
              min="1"
              required
            />
          </div>

          {/* Language */}
<div>
  <label className="block text-sm font-medium text-gray-300 mb-2">
    Language(s) * (Hold Ctrl/Cmd to select multiple)
  </label>
  <select
    multiple
    value={formData.language}
    onChange={handleLanguageChange}
    className="input-field h-32"
    required
  >
    {LANGUAGES.map((lang) => (
      <option key={lang} value={lang}>
        {lang}
      </option>
    ))}
  </select>
  <p className="text-xs text-gray-500 mt-1">
    Selected: {formData.language.join(', ') || 'None'}
  </p>
</div>

          {/* Cast */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Cast (comma-separated)
            </label>
            <input
              type="text"
              name="cast"
              value={formData.cast}
              onChange={handleChange}
              className="input-field"
              placeholder="Tim Robbins, Morgan Freeman, Bob Gunton"
            />
          </div>

          {/* Poster URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Poster URL
            </label>
            <input
              type="url"
              name="posterUrl"
              value={formData.posterUrl}
              onChange={handleChange}
              className="input-field"
              placeholder="https://example.com/poster.jpg"
            />
          </div>

          {/* Trailer URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Trailer URL
            </label>
            <input
              type="url"
              name="trailerUrl"
              value={formData.trailerUrl}
              onChange={handleChange}
              className="input-field"
              placeholder="https://youtube.com/watch?v=..."
            />
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Country
            </label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="input-field"
              placeholder="USA"
            />
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-end space-x-4 mt-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Adding Film...' : 'Add Film'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFilmForm;