import { body, param, validationResult } from 'express-validator';

export const validateCategory = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required'),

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

export const validateCategoryId = [
  param('id')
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

    next();
  }
];

