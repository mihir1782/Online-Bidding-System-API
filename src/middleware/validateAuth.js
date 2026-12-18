import { body, validationResult } from 'express-validator';

export const validateLogin = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required'),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),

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

export const validateSignup = [
  body('email')
    .trim()
    .notEmpty()
    .isEmail()
    .withMessage('A valid email is required'),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),

  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required'),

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

