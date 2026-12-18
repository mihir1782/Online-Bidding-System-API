import {
  findAllCategories,
  findCategoryById,
  createCategory as createCategoryRepo,
  updateCategory as updateCategoryRepo
} from '../repositories/categoryRepository.js';

export async function getAllCategories() {
  return await findAllCategories();
};

export async function getCategoryById(id) {
  const category = await findCategoryById(id);

  if (!category) {
    const error = new Error('Category not found');
    error.status = 404;
    throw error;
  }

  return category;
};

export async function createCategory(categoryData) {
  return await createCategoryRepo(categoryData);
};

export async function updateCategory(id, categoryData) {
  const category = await findCategoryById(id);

  if (!category) {
    const error = new Error('Category not found');
    error.status = 404;
    throw error;
  }

  return await updateCategoryRepo(id, categoryData);
};

