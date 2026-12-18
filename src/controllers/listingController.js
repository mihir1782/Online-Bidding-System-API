import {getAllListings, getListingById, createListing, updateListing, deleteListing, closeListing} 
from '../services/listingService.js';

export async function getAllListingsHandler(req, res) {
  const {
    status,
    categoryId,
    sortBy = 'createdAt',
    order = 'desc',
    offset = 0,
    limit = 10
  } = req.query;

  const options = {
    status,
    categoryId: categoryId ? parseInt(categoryId) : undefined,
    sortBy,
    order,
    offset: parseInt(offset),
    limit: parseInt(limit)
  };

  const listings = await getAllListings(options);
  res.status(200).json(listings);
}

export async function getListingByIdHandler(req, res) {
  const id = parseInt(req.params.id);
  const listing = await getListingById(id);
  res.status(200).json(listing);
}

export async function createListingHandler(req, res) {
  const { title, startingPrice, categoryId } = req.body;

  const newListing = await createListing(
    { title, startingPrice, categoryId },
    req.user
  );

  res.status(201).json(newListing);
}

export async function updateListingHandler(req, res) {
  const id = parseInt(req.params.id);
  const { title, startingPrice, categoryId } = req.body;

  const updatedListing = await updateListing(
    id,
    { title, startingPrice, categoryId },
    req.user
  );

  res.status(200).json(updatedListing);
}

export async function deleteListingHandler(req, res) {
  const id = parseInt(req.params.id);

  await deleteListing(id, req.user);

  res.status(204).send();
}

export async function closeListingHandler(req, res) {
  const id = parseInt(req.params.id);

  const listing = await closeListing(id, req.user);

  res.status(200).json(listing);
}
