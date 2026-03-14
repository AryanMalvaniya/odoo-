import express from 'express';
import { getReceipts, getReceipt, createReceipt, validateReceipt, deleteReceipt } from '../controllers/receipts.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { z } from 'zod';

const router = express.Router();

const receiptSchema = z.object({
  body: z.object({
    supplier: z.string(),
    lines: z.array(z.object({
      productId: z.string().uuid(),
      qtyExpected: z.number().int().positive(),
    })),
  }),
});

router.use(protect);

router.get('/', getReceipts);
router.get('/:id', getReceipt);
router.post('/', validate(receiptSchema), createReceipt);
router.post('/:id/validate', authorize('MANAGER'), validateReceipt);
router.delete('/:id', authorize('MANAGER'), deleteReceipt);

export default router;
