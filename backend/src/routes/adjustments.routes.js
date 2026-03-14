import express from 'express';
import { createAdjustment } from '../controllers/adjustments.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { z } from 'zod';

const router = express.Router();

const adjustmentSchema = z.object({
  body: z.object({
    productId: z.string().uuid(),
    locationId: z.string().uuid(),
    countedQty: z.number().int().nonnegative(),
    note: z.string().optional(),
  }),
});

router.use(protect);
router.post('/', authorize('MANAGER'), validate(adjustmentSchema), createAdjustment);

export default router;
