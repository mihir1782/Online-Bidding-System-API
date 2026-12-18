import { param, validationResult } from 'express-validator';

export const validateWatchlist = [
  param('listingId')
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

