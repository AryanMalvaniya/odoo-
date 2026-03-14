import { prisma } from '../app.js';
import { getProductStockByLocation } from '../services/stock.service.js';

export const getProducts = async (req, res, next) => {
  try {
    const { search, category } = req.query;

    const where = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (category) {
      where.category = { name: category };
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: { category: true },
    });

    if (!product) {
      return res.status(404).json({ error: true, message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, sku, categoryId, unitOfMeasure, reorderMin } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        sku,
        categoryId,
        unitOfMeasure,
        reorderMin: reorderMin || 10,
      },
      include: { category: true },
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
};

export const getProductStock = async (req, res, next) => {
  try {
    const stock = await getProductStockByLocation(req.params.id);
    res.json(stock);
  } catch (error) {
    next(error);
  }
};
