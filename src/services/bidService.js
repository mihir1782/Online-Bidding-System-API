import {createBid} from '../repositories/bidRepository.js';
import {findListingById} from '../repositories/listingRepository.js';

export async function placeBid(listingId, amount, user) {
  const listing = await findListingById(listingId);

  if (!listing) {
    const error = new Error('Listing not found');
    error.status = 404;
    throw error;
  }

  if (user.role !== 'USER') {
    const error = new Error('Admin users cannot place bids');
    error.status = 403;
    throw error;
  }

  if (listing.sellerId === user.id) {
    const error = new Error('You cannot bid on your own listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Listing is SOLD');
    error.status = 400;
    throw error;
  }

  let highestAmount = listing.startingPrice;

  if (listing.bids.length > 0) {
    highestAmount = listing.bids[0].amount;
  }

  if (amount <= highestAmount) {
    const error = new Error('Bid amount must exceed the current highest bid');
    error.status = 400;
    throw error;
  }

  const newBid = await createBid({
    amount,
    status: 'PENDING',
    bidderId: user.id,
    listingId
  });

  return newBid;
}
