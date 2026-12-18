import express from 'express';

import {
  getAllListingsHandler,
  getListingByIdHandler,
  createListingHandler,
  updateListingHandler,
  deleteListingHandler,
  closeListingHandler
} from '../controllers/listingController.js';

import { placeBidHandler } from '../controllers/bidController.js';
import {authenticateToken} from '../middleware/auth.js';
import {validateListing, validateListingId, validateListingQuery, validateUpdateListing} from '../middleware/validateListing.js';
import {validateBid} from '../middleware/validateBid.js';

const router = express.Router();

// Get all listings
router.get('/', validateListingQuery, getAllListingsHandler);

// Get a listing by ID
router.get('/:id', validateListingId, getListingByIdHandler);

// Create a listing
router.post(
  '/',
  authenticateToken,
  validateListing,
  createListingHandler
);

// Update a listing
router.put(
  '/:id',
  authenticateToken,
  validateListingId,
  validateUpdateListing,
  updateListingHandler
);

// Delete a listing
router.delete(
  '/:id',
  authenticateToken,
  validateListingId,
  deleteListingHandler
);

// PATCH is used when you want to make a partial update to an existing resource.
// Close a listing and accept the highest bid
// Only the listing owner can close an OPEN listing with at least one bid
router.patch(
  '/:id/status',
  authenticateToken,
  validateListingId,
  closeListingHandler
);

// Place a bid on a listing
// Only authenticated USER accounts can place bids
router.post(
  '/:id/bids',
  authenticateToken,
  validateListingId,
  validateBid,
  placeBidHandler
);

export default router;
