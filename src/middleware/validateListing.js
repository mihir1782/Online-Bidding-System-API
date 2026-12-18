import { body, param, query, matchedData, validationResult } from 'express-validator';

export const validateListing = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required'),

  body('startingPrice')
    .isFloat({ gt: 0 })
    .withMessage('Starting price must be greater than 0'),

  body('categoryId')
    .isInt({ min: 1 })
    .withMessage('A valid category ID is required'),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error();
      error.status = 400;
      error.errors = errors.array().map((item) => item.msg);
      return next(error);
    }

    req.body.startingPrice = Number(req.body.startingPrice);
    req.body.categoryId = Number(req.body.categoryId);

    next();
  }
];

export const validateListingId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Listing ID must be a positive integer'),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error();
      error.status = 400;
      error.errors = errors.array().map((item) => item.msg);
      return next(error);
    }

    next();
  }
];

export const validateListingQuery = [
  query('status')
    .optional()
    .isIn(['OPEN', 'SOLD'])
    .withMessage('Status must be OPEN or SOLD'),

  query('categoryId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Category ID must be a positive integer'),

  query('sortBy')
    .optional()
    .isIn(['createdAt', 'startingPrice'])
    .withMessage('Invalid sort field'),

  query('order')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Order must be asc or desc'),

  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Offset must be a non-negative integer'),

  query('limit')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Limit must be a positive integer'),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error();
      error.status = 400;
      error.errors = errors.array().map((item) => item.msg);
      return next(error);
    }

    next();
  }
];

export const validateUpdateListing = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty'),

  body('startingPrice')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Starting price must be greater than 0'),

  body('categoryId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('A valid category ID is required'),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error();
      error.status = 400;
      error.errors = errors.array().map((item) => item.msg);
      return next(error);
    }

    const listingData = matchedData(req, {
      locations: ['body']
    });

    if (Object.keys(listingData).length === 0) {
      const error = new Error('At least one valid listing field is required');
      error.status = 400;
      return next(error);
    }

    if (listingData.startingPrice !== undefined) {
      listingData.startingPrice = Number(listingData.startingPrice);
    }

    if (listingData.categoryId !== undefined) {
      listingData.categoryId = Number(listingData.categoryId);
    }

    req.body = listingData;

    next();
  }
];

