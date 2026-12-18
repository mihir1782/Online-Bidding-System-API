import { body, validationResult } from 'express-validator';

export const validateBid = [
  body('amount')
    .isFloat({ gt: 0 })
    .withMessage('Bid amount must be greater than 0'),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error();
      error.status = 400;
      error.errors = errors.array().map((item) => item.msg);
      return next(error);
    }

    req.body.amount = Number(req.body.amount);

    next();
  }
];