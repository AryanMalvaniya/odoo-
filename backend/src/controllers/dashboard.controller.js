import { prisma } from '../app.js';

export const getKPIs = async (req, res, next) => {
  try {
    const totalProducts = await prisma.product.count();

    // Total stock is the sum of all movements
    const stockResult = await prisma.stockMove.aggregate({
      _sum: { quantity: true }
    });
    const totalStock = stockResult._sum.quantity || 0;

    // Pending documents
    const pendingReceipts = await prisma.receipt.count({ where: { status: 'DRAFT' } });
    const pendingDeliveries = await prisma.delivery.count({ where: { status: { in: ['DRAFT', 'PICKING', 'PACKING'] } } });

    // Low stock count (Product reorderMin > currentStock)
    // Complexity: Requires joining with movements. 
    // For a faster KPI, we might want a denormalized products.currentStock field, 
    // but per specs we use the ledger as source of truth.
    const products = await prisma.product.findMany({
      include: { stockMoves: { select: { quantity: true } } }
    });

    const lowStockCount = products.filter(p => {
      const currentStock = p.stockMoves.reduce((sum, m) => sum + m.quantity, 0);
      return currentStock < p.reorderMin && currentStock > 0;
    }).length;

    const outOfStockCount = products.filter(p => {
      const currentStock = p.stockMoves.reduce((sum, m) => sum + m.quantity, 0);
      return currentStock <= 0;
    }).length;

    // Recent movements
    const recentMoves = await prisma.stockMove.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { product: { select: { name: true, sku: true } } }
    });

    res.json({
      totalProducts,
      totalStock,
      lowStockCount,
      outOfStockCount,
      pendingReceipts,
      pendingDeliveries,
      recentMoves
    });
  } catch (error) {
    next(error);
  }
};
