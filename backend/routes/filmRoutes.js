const express = require('express');
const {
  getFilms,
  getFilm,
  createFilm,
  updateFilm,
  deleteFilm,
  getFilmsByGenre
} = require('../controllers/filmController');

const router = express.Router();

// Include other resource routers
const reviewRouter = require('./reviewRoutes');

const { protect, authorize } = require('../middleware/auth');

// Re-route into other resource routers
router.use('/:filmId/reviews', reviewRouter);

router.route('/genre/:genre').get(getFilmsByGenre);

router
  .route('/')
  .get(getFilms)
  .post(protect, authorize('producer'), createFilm);

router
  .route('/:id')
  .get(getFilm)
  .put(protect, authorize('producer'), updateFilm)
  .delete(protect, authorize('producer'), deleteFilm);

module.exports = router;