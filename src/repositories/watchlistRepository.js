import prisma from '../config/db.js';

export async function findWatchlistByUserId(userId) {
  return await prisma.watchlist.findMany({
    where: { userId },
    include: {
      listing: {
        include: {
          seller: {
            select: {
              id: true,
              name: true
            }
          },
          category: {
            select: {
              id: true,
              name: true
            }
          }
        }
      }
    }
  });
};

export async function createWatchlistItem(userId, listingId) {
  return await prisma.watchlist.create({
    data: {
      userId,
      listingId
    }
  });
};

export async function deleteWatchlistItem(userId, listingId) {
  return await prisma.watchlist.delete({
    where: {
      userId_listingId: {
        userId,
        listingId
      }
    }
  });
};


