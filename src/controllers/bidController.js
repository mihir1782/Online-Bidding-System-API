import { placeBid } from '../services/bidService.js';

export async function placeBidHandler(req, res) {
  const listingId = parseInt(req.params.id);
  const { amount } = req.body;

  const newBid = await placeBid(listingId, amount, req.user);

  res.status(201).json(newBid);
}
