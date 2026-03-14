import express from 'express';
import { getDeliveries, getDelivery, createDelivery, updateDeliveryStatus, validateDelivery } from '../controllers/deliveries.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { z } from 'zod';

const router = express.Router();

const deliverySchema = z.object({
  body: z.object({
    customerRef: z.string(),
    lines: z.array(z.object({
      productId: z.string().uuid(),
      qty: z.number().int().positive(),
    })),
  }),
});

router.use(protect);

router.get('/', getDeliveries);
router.get('/:id', getDelivery);
router.post('/', validate(deliverySchema), createDelivery);
router.patch('/:id/status', updateDeliveryStatus);
router.post('/:id/validate', authorize('MANAGER'), validateDelivery);

export default router;
