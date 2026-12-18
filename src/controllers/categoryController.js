import {
  getAllCategories as getAllCategoriesService,
  getCategoryById as getCategoryByIdService,
  createCategory as createCategoryService,
  updateCategory as updateCategoryService
} from '../services/categoryService.js';

export async function getAllCategories(req, res, next){
  try {
    const categories = await getAllCategoriesService();
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};

export async function getCategoryById(req, res, next){
  try {
    const id = parseInt(req.params.id);
    const category = await getCategoryByIdService(id);
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

export async function createCategory(req, res, next){
  try {
    const category = await createCategoryService(req.body);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export async function updateCategory(req, res, next){
  try {
    const id = parseInt(req.params.id);
    const category = await updateCategoryService(id, req.body);
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

