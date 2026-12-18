import {
  findAllListings,
  findListingById,
  createListing as createListingRepo,
  updateListing as updateListingRepo,
  deleteListing as deleteListingRepo,
  closeListing as closeListingRepo
} from '../repositories/listingRepository.js';
import { findCategoryById } from '../repositories/categoryRepository.js';

export async function getAllListings(filters) {
  const listings = await findAllListings(filters);
  return listings;
}

export async function getListingById(id) {
  const listing = await findListingById(id);

  if (!listing) {
    const error = new Error('Listing not found');
    error.status = 404;
    throw error;
  }

  return listing;
}

export async function createListing(listingData, user) {
  if (user.role !== 'USER') {
    const error = new Error('Admin users cannot create listings');
    error.status = 403;
    throw error;
  }

  const category = await findCategoryById(
    listingData.categoryId
  );

  if (!category) {
    const error = new Error('Category not found');
    error.status = 400;
    throw error;
  }

  const newListing = await createListingRepo({
    title: listingData.title,
    startingPrice: listingData.startingPrice,
    status: 'OPEN',
    sellerId: user.id,
    categoryId: listingData.categoryId
  });

  return newListing;
}

export async function updateListing(id, listingData, user) {
  const listing = await findListingById(id);

  if (!listing) {
    const error = new Error('Listing not found');
    error.status = 404;
    throw error;
  }

  if (listing.sellerId !== user.id) {
    const error = new Error('You are not the owner of this listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Listing is SOLD');
    error.status = 400;
    throw error;
  }

  if (listingData.categoryId !== undefined) {
    const category = await findCategoryById(
      listingData.categoryId
    );

    if (!category) {
      const error = new Error('Category not found');
      error.status = 400;
      throw error;
    }
  }

  const updatedListing = await updateListingRepo(
    id,
    listingData
  );

  return updatedListing;
}

export async function deleteListing(id, user) {
  const listing = await findListingById(id);

  if (!listing) {
    const error = new Error('Listing not found');
    error.status = 404;
    throw error;
  }

  if (listing.sellerId !== user.id && user.role !== 'ADMIN') {
    const error = new Error('You are not authorized to delete this listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Listing is SOLD');
    error.status = 400;
    throw error;
  }

  await deleteListingRepo(id);  
}

export async function closeListing(id, user) {
  const listing = await findListingById(id);

  if (!listing) {
    const error = new Error('Listing not found');
    error.status = 404;
    throw error;
  }

  if (listing.sellerId !== user.id) {
    const error = new Error('You are not the owner of this listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Listing is already SOLD');
    error.status = 400;
    throw error;
  }

  if (listing.bids.length === 0) {
    const error = new Error('No bids found for this listing');
    error.status = 400;
    throw error;
  }

  const closedListing = await closeListingRepo(id);

  return closedListing;
}
