import express from 'express';
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getProductStock } from '../controllers/products.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { z } from 'zod';

const router = express.Router();

const productSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    sku: z.string(),
    categoryId: z.string().uuid(),
    unitOfMeasure: z.string(),
    reorderMin: z.number().int().optional(),
  }),
});

router.use(protect);

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', authorize('MANAGER'), validate(productSchema), createProduct);
router.put('/:id', authorize('MANAGER'), updateProduct);
router.delete('/:id', authorize('MANAGER'), deleteProduct);
router.get('/:id/stock', getProductStock);

export default router;
