import express from 'express';
import {
  getWatchlistHandler,
  addToWatchlistHandler,
  removeFromWatchlistHandler
} from '../controllers/watchlistController.js';

import {authenticateToken} from '../middleware/auth.js';
import {validateWatchlist} from '../middleware/validateWatchlist.js';

const router = express.Router();

// Get the current user's watchlist
router.get(
  '/',
  authenticateToken,
  getWatchlistHandler
);

// Add a listing to the watchlist
router.post(
  '/:listingId',
  authenticateToken,
  validateWatchlist,
  addToWatchlistHandler
);

// Remove a listing from the watchlist
router.delete(
  '/:listingId',
  authenticateToken,
  validateWatchlist,
  removeFromWatchlistHandler
);

export default router;