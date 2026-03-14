import { prisma } from '../app.js';
import { validateReceiptStock } from '../services/stock.service.js';

export const getReceipts = async (req, res, next) => {
  try {
    const { status, supplier } = req.query;
    const where = {};
    if (status) where.status = status;
    if (supplier) where.supplier = { contains: supplier, mode: 'insensitive' };

    const receipts = await prisma.receipt.findMany({
      where,
      include: { lines: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(receipts);
  } catch (error) {
    next(error);
  }
};

export const getReceipt = async (req, res, next) => {
  try {
    const receipt = await prisma.receipt.findUnique({
      where: { id: req.params.id },
      include: { lines: { include: { product: true } } },
    });
    if (!receipt) return res.status(404).json({ error: true, message: 'Receipt not found' });
    res.json(receipt);
  } catch (error) {
    next(error);
  }
};

export const createReceipt = async (req, res, next) => {
  try {
    const { supplier, lines } = req.body;
    const receipt = await prisma.receipt.create({
      data: {
        supplier,
        createdBy: req.user.id,
        lines: {
          create: lines.map(line => ({
            productId: line.productId,
            qtyExpected: line.qtyExpected,
          })),
        },
      },
      include: { lines: true },
    });
    res.status(201).json(receipt);
  } catch (error) {
    next(error);
  }
};

export const validateReceipt = async (req, res, next) => {
  try {
    const { locationId } = req.body;
    if (!locationId) return res.status(400).json({ error: true, message: 'Location ID is required' });

    await validateReceiptStock(req.params.id, locationId);
    res.json({ success: true, message: 'Receipt validated and stock updated' });
  } catch (error) {
    next(error);
  }
};

export const deleteReceipt = async (req, res, next) => {
  try {
    const receipt = await prisma.receipt.findUnique({ where: { id: req.params.id } });
    if (!receipt || receipt.status !== 'DRAFT') {
      return res.status(400).json({ error: true, message: 'Only draft receipts can be deleted' });
    }
    await prisma.receipt.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Receipt deleted' });
  } catch (error) {
    next(error);
  }
};
