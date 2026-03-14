import express from 'express';
import { createTransfer } from '../controllers/transfers.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { z } from 'zod';

const router = express.Router();

const transferSchema = z.object({
  body: z.object({
    productId: z.string().uuid(),
    fromLocationId: z.string().uuid(),
    toLocationId: z.string().uuid(),
    quantity: z.number().int().positive(),
    note: z.string().optional(),
  }),
});

router.use(protect);
router.post('/', validate(transferSchema), createTransfer);

export default router;
