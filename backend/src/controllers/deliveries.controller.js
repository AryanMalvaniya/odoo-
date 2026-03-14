import { prisma } from '../app.js';
import { validateDeliveryStock } from '../services/stock.service.js';

export const getDeliveries = async (req, res, next) => {
  try {
    const deliveries = await prisma.delivery.findMany({
      include: { lines: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(deliveries);
  } catch (error) {
    next(error);
  }
};

export const getDelivery = async (req, res, next) => {
  try {
    const delivery = await prisma.delivery.findUnique({
      where: { id: req.params.id },
      include: { lines: { include: { product: true } } },
    });
    if (!delivery) return res.status(404).json({ error: true, message: 'Delivery not found' });
    res.json(delivery);
  } catch (error) {
    next(error);
  }
};

export const createDelivery = async (req, res, next) => {
  try {
    const { customerRef, lines } = req.body;
    const delivery = await prisma.delivery.create({
      data: {
        customerRef,
        createdBy: req.user.id,
        lines: {
          create: lines.map(line => ({
            productId: line.productId,
            qty: line.qty,
          })),
        },
      },
      include: { lines: true },
    });
    res.status(201).json(delivery);
  } catch (error) {
    next(error);
  }
};

export const updateDeliveryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const delivery = await prisma.delivery.update({
      where: { id: req.params.id },
      data: { status },
    });
    res.json(delivery);
  } catch (error) {
    next(error);
  }
};

export const validateDelivery = async (req, res, next) => {
  try {
    const { locationId } = req.body;
    if (!locationId) return res.status(400).json({ error: true, message: 'Location ID is required' });

    await validateDeliveryStock(req.params.id, locationId);
    res.json({ success: true, message: 'Delivery validated and stock updated' });
  } catch (error) {
    next(error);
  }
};
