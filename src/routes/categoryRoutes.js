import express from 'express';
import {getAllCategories, getCategoryById, createCategory, updateCategory} from '../controllers/categoryController.js';
import {authenticateToken, authorizeAdmin} from '../middleware/auth.js';
import {validateCategory, validateCategoryId} from '../middleware/validateCategory.js';

const router = express.Router();

// Public routes
router.get('/', getAllCategories);
router.get('/:id', validateCategoryId, getCategoryById);

// Admin routes
router.post(
  '/',
  authenticateToken,
  authorizeAdmin,
  validateCategory,
  createCategory
);

router.put(
  '/:id',
  authenticateToken,
  authorizeAdmin,
  validateCategoryId,
  validateCategory,
  updateCategory
);

export default router;
