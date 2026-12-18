import prisma from '../config/db.js';

export async function findAllCategories() {
  return await prisma.category.findMany();
};

export async function findCategoryById(id) {
  return await prisma.category.findUnique({
    where: { id }
  });
};

export async function createCategory(categoryData) {
  try {
    return await prisma.category.create({
      data: categoryData
    });
  } catch (error) {
    if (error.code === 'P2002') {
      const newError = new Error('Category name already exists');
      newError.status = 409;
      throw newError;
    }

    throw error;
  }
};

export async function updateCategory(id, categoryData) {
  try {
    return await prisma.category.update({
      where: { id },
      data: categoryData
    });
  } catch (error) {
    if (error.code === 'P2002') {
      const newError = new Error('Category name already exists');
      newError.status = 409;
      throw newError;
    }

    throw error;
  }
};


