import prisma from '../config/db.js';

export async function createBid(bidData) {
  return await prisma.bid.create({
    data: bidData
  });
};


