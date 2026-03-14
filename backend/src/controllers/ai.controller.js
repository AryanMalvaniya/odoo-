import { prisma } from '../app.js';
import { answerStockQuery } from '../services/ai.service.js';

export const queryAI = async (req, res, next) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: true, message: 'Question is required' });

    // Prepare a stock snapshot for context
    const products = await prisma.product.findMany({
      include: { 
        category: { select: { name: true } },
        stockMoves: { select: { quantity: true } } 
      }
    });

    const stockSnapshot = products.map(p => ({
      name: p.name,
      sku: p.sku,
      category: p.category.name,
      currentStock: p.stockMoves.reduce((sum, m) => sum + m.quantity, 0),
      reorderMin: p.reorderMin,
      unit: p.unitOfMeasure
    }));

    const answer = await answerStockQuery(question, stockSnapshot);
    res.json({ answer });
  } catch (error) {
    next(error);
  }
};
