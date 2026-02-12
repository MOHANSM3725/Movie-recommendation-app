const Film = require('../models/Film');

// @desc    Get all films
// @route   GET /api/films
// @access  Public
exports.getFilms = async (req, res) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude from filtering
    const removeFields = ['select', 'sort', 'page', 'limit', 'search'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    query = Film.find(JSON.parse(queryStr)).populate('addedBy', 'name email');

    // Search functionality
    if (req.query.search) {
      query = query.find({
        $or: [
          { title: { $regex: req.query.search, $options: 'i' } },
          { description: { $regex: req.query.search, $options: 'i' } },
          { director: { $regex: req.query.search, $options: 'i' } }
        ]
      });
    }

    // Genre filter
    if (req.query.genre) {
      query = query.find({ genre: { $in: req.query.genre.split(',') } });
    }

    // Select fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt'); // Default: newest first
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Film.countDocuments(JSON.parse(queryStr));

    query = query.skip(startIndex).limit(limit);

    // Execute query
    const films = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: films.length,
      total,
      pagination,
      data: films
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single film
// @route   GET /api/films/:id
// @access  Public
exports.getFilm = async (req, res) => {
  try {
    const film = await Film.findById(req.params.id).populate('addedBy', 'name email role');

    if (!film) {
      return res.status(404).json({
        success: false,
        message: 'Film not found'
      });
    }

    res.status(200).json({
      success: true,
      data: film
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new film
// @route   POST /api/films
// @access  Private (Producer only)
exports.createFilm = async (req, res) => {
  try {
    // Add user to req.body
    req.body.addedBy = req.user.id;

    const film = await Film.create(req.body);

    res.status(201).json({
      success: true,
      data: film
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update film
// @route   PUT /api/films/:id
// @access  Private (Producer who created it)
exports.updateFilm = async (req, res) => {
  try {
    let film = await Film.findById(req.params.id);

    if (!film) {
      return res.status(404).json({
        success: false,
        message: 'Film not found'
      });
    }

    // Make sure user is film owner
    if (film.addedBy.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authorized to update this film'
      });
    }

    film = await Film.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: film
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete film
// @route   DELETE /api/films/:id
// @access  Private (Producer who created it)
exports.deleteFilm = async (req, res) => {
  try {
    const film = await Film.findById(req.params.id);

    if (!film) {
      return res.status(404).json({
        success: false,
        message: 'Film not found'
      });
    }

    // Make sure user is film owner
    if (film.addedBy.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authorized to delete this film'
      });
    }

    await film.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get films by genre
// @route   GET /api/films/genre/:genre
// @access  Public
exports.getFilmsByGenre = async (req, res) => {
  try {
    const films = await Film.find({ genre: req.params.genre })
      .sort('-averageRating')
      .populate('addedBy', 'name');

    res.status(200).json({
      success: true,
      count: films.length,
      data: films
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};