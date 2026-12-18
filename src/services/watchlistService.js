import {findWatchlistByUserId, createWatchlistItem, deleteWatchlistItem} from '../repositories/watchlistRepository.js';
import {findListingById} from '../repositories/listingRepository.js';

export async function getWatchlist(userId) {
  const watchlist = await findWatchlistByUserId(userId);

  return watchlist;
}

export async function addToWatchlist(userId, listingId) {
  const listing = await findListingById(listingId);

  if (!listing) {
    const error = new Error('Listing not found');
    error.status = 400;
    throw error;
  }

  const existingItem = await findWatchlistByUserId(userId);

  const alreadyWatching = existingItem.some(
    (item) => item.listingId === listingId
  );

  if (alreadyWatching) {
    const error = new Error('Listing already in watchlist');
    error.status = 409;
    throw error;
  }

  const newItem = await createWatchlistItem(
    userId,
    listingId
  );

  return newItem;
}

export async function removeFromWatchlist(userId, listingId) {
  const watchlist = await findWatchlistByUserId(userId);

  const existingItem = watchlist.find(
    (item) => item.listingId === listingId
  );

  if (!existingItem) {
    const error = new Error('Listing not found in watchlist');
    error.status = 404;
    throw error;
  }

  await deleteWatchlistItem(userId, listingId);
}
