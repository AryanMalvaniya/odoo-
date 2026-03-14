import { prisma } from '../app.js';

/**
 * Single source of truth for stock levels.
 * Stock = SUM(Movements)
 */
export const getProductStock = async (productId) => {
  const result = await prisma.stockMove.aggregate({
    where: { productId },
    _sum: { quantity: true }
  });
  return result._sum.quantity || 0;
};

/**
 * Get stock levels for a product across all locations
 */
export const getProductStockByLocation = async (productId) => {
  const moves = await prisma.stockMove.groupBy({
    by: ['toLocationId', 'fromLocationId'],
    where: { productId },
    _sum: { quantity: true }
  });

  // Calculate net per location
  const locationStock = {};

  moves.forEach(move => {
    if (move.toLocationId) {
      locationStock[move.toLocationId] = (locationStock[move.toLocationId] || 0) + move._sum.quantity;
    }
    if (move.fromLocationId) {
      locationStock[move.fromLocationId] = (locationStock[move.fromLocationId] || 0) - move._sum.quantity;
    }
  });

  return locationStock;
};

/**
 * Validates a receipt and creates stock movements
 * This is wrapped in a Prisma transaction for atomicity.
 */
export const validateReceiptStock = async (receiptId, warehouseLocationId) => {
  const receipt = await prisma.receipt.findUnique({
    where: { id: receiptId },
    include: { lines: true }
  });

  if (!receipt || receipt.status !== 'DRAFT') {
    throw new Error('Receipt not found or already validated');
  }

  return await prisma.$transaction(async (tx) => {
    // 1. Update receipt status
    await tx.receipt.update({
      where: { id: receiptId },
      data: { status: 'VALIDATED', validatedAt: new Date() }
    });

    // 2. Create stock moves for each line
    const moveData = receipt.lines.map(line => ({
      productId: line.productId,
      quantity: line.qtyReceived, // Positive for stock in
      type: 'RECEIPT',
      referenceId: receiptId,
      toLocationId: warehouseLocationId
    }));

    await tx.stockMove.createMany({ data: moveData });

    return { success: true };
  });
};

/**
 * Validates a delivery and reduces stock
 */
export const validateDeliveryStock = async (deliveryId, warehouseLocationId) => {
  const delivery = await prisma.delivery.findUnique({
    where: { id: deliveryId },
    include: { lines: true }
  });

  if (!delivery || delivery.status === 'VALIDATED') {
    throw new Error('Delivery not found or already validated');
  }

  return await prisma.$transaction(async (tx) => {
    await tx.delivery.update({
      where: { id: deliveryId },
      data: { status: 'VALIDATED' }
    });

    const moveData = delivery.lines.map(line => ({
      productId: line.productId,
      quantity: -line.qty, // Negative for stock out
      type: 'DELIVERY',
      referenceId: deliveryId,
      fromLocationId: warehouseLocationId
    }));

    await tx.stockMove.createMany({ data: moveData });

    return { success: true };
  });
};
