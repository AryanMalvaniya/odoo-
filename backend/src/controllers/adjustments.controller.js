import { prisma } from '../app.js';
import { getProductStock } from '../services/stock.service.js';

export const createAdjustment = async (req, res, next) => {
  try {
    const { productId, locationId, countedQty, note } = req.body;

    const currentStock = await getProductStock(productId);
    const delta = countedQty - currentStock;

    if (delta === 0) {
      return res.json({ success: true, message: 'No adjustment needed (stock matches counted quantity)' });
    }

    const adjustment = await prisma.stockMove.create({
      data: {
        productId,
        toLocationId: delta > 0 ? locationId : null,
        fromLocationId: delta < 0 ? locationId : null,
        quantity: delta,
        type: 'ADJUSTMENT',
        note,
        createdBy: req.user.id,
      },
    });

    res.status(201).json(adjustment);
  } catch (error) {
    next(error);
  }
};
