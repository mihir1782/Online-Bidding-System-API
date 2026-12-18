import prisma from '../config/db.js';

export async function findAllListings(filters) {
  const { status, categoryId, sortBy, order, offset, limit } = filters;

  const where = {};

  if (status) {
    where.status = status;
  }

  if (categoryId) {
    where.categoryId = categoryId;
  }

  return await prisma.listing.findMany({
    where,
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
    },
    orderBy: {
      [sortBy]: order
    },
    skip: offset,
    take: limit
  });
};

export async function findListingById(id) {
  return await prisma.listing.findUnique({
    where: { id },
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
      },
      bids: {
        orderBy: {
          amount: 'desc'
        }
      }
    }
  });
};

export async function createListing(listingData) {
  return await prisma.listing.create({
    data: listingData,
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
  });
};

export async function updateListing(id, listingData) {
  return await prisma.listing.update({
    where: { id },
    data: listingData,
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
  });
};

export async function deleteListing(id) {
  return await prisma.$transaction(async (tx) => {
    // Delete all bids associated with the listing
    await tx.bid.deleteMany({
      where: { listingId: id }
    });

    // Remove watchlist entries referencing the listing
    await tx.watchlist.deleteMany({
      where: { listingId: id }
    });

    // Delete the listing after removing its related records
    return await tx.listing.delete({
      where: { id }
    });
  });
};

export async function closeListing(id) {
  return await prisma.$transaction(async (tx) => {
    const bids = await tx.bid.findMany({
      where: { listingId: id },
      orderBy: {
        amount: 'desc'
      }
    });

    await tx.bid.update({
      where: { id: bids[0].id },
      data: {
        status: 'ACCEPTED'
      }
    });

    await tx.bid.updateMany({
      where: {
        listingId: id,
        id: {
          not: bids[0].id
        }
      },
      data: {
        status: 'REJECTED'
      }
    });

    return await tx.listing.update({
      where: { id },
      data: {
        status: 'SOLD'
      },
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
        },
        bids: {
          orderBy: {
            amount: 'desc'
          }
        }
      }
    });
  });
};


