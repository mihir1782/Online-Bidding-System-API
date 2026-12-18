import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist
} from '../services/watchlistService.js';

export async function getWatchlistHandler(req, res) {
  const watchlist = await getWatchlist(req.user.id);

  res.status(200).json(watchlist);
}

export async function addToWatchlistHandler(req, res) {
  const listingId = parseInt(req.params.listingId);

  const newItem = await addToWatchlist(req.user.id, listingId);

  res.status(201).json(newItem);
}

export async function removeFromWatchlistHandler(req, res) {
  const listingId = parseInt(req.params.listingId);

  await removeFromWatchlist(req.user.id, listingId);

  res.status(204).send();
}
