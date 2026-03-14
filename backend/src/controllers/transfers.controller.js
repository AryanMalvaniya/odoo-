import { prisma } from '../app.js';

export const createTransfer = async (req, res, next) => {
  try {
    const { productId, fromLocationId, toLocationId, quantity, note } = req.body;

    // Use a transaction to ensure both legs of the transfer are recorded
    const transfer = await prisma.$transaction(async (tx) => {
      // 1. Record stock leaving source
      const outMove = await tx.stockMove.create({
        data: {
          productId,
          fromLocationId,
          quantity: -quantity,
          type: 'TRANSFER',
          note: `Transfer Out: ${note || ''}`,
          createdBy: req.user.id,
        },
      });

      // 2. Record stock entering destination
      const inMove = await tx.stockMove.create({
        data: {
          productId,
          toLocationId,
          quantity: quantity,
          type: 'TRANSFER',
          note: `Transfer In: ${note || ''}`,
          createdBy: req.user.id,
          referenceId: outMove.id, // Link them
        },
      });

      return { outMove, inMove };
    });

    res.status(201).json(transfer);
  } catch (error) {
    next(error);
  }
};
