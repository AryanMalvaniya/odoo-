import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const salt = await bcrypt.genSalt(10);
  const demoPassword = await bcrypt.hash('Demo@1234', salt);

  // 1. Users
  console.log('Seeding users...');
  await prisma.user.upsert({
    where: { email: 'admin@core.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@core.com',
      passwordHash: demoPassword,
      role: 'MANAGER',
    },
  });

  await prisma.user.upsert({
    where: { email: 'staff@core.com' },
    update: {},
    create: {
      name: 'Staff User',
      email: 'staff@core.com',
      passwordHash: demoPassword,
      role: 'STAFF',
    },
  });

  // 2. Warehouses
  console.log('Seeding warehouses...');
  const mainWh = await prisma.warehouse.create({
    data: { name: 'Main Warehouse', address: '123 Logistics Way' },
  });
  const prodWh = await prisma.warehouse.create({
    data: { name: 'Production Floor', address: 'Building B' },
  });
  const coldWh = await prisma.warehouse.create({
    data: { name: 'Cold Storage', address: 'Building C (Basement)' },
  });

  // 3. Locations
  console.log('Seeding locations...');
  const shelfA = await prisma.location.create({ data: { name: 'Shelf A', warehouseId: mainWh.id } });
  const shelfB = await prisma.location.create({ data: { name: 'Shelf B', warehouseId: mainWh.id } });
  const prodLine = await prisma.location.create({ data: { name: 'Line 1', warehouseId: prodWh.id } });
  const freezer1 = await prisma.location.create({ data: { name: 'Freezer 1', warehouseId: coldWh.id } });

  // 4. Categories
  console.log('Seeding categories...');
  const cats = ['Steel', 'Fasteners', 'Electrical', 'Packaging', 'Tools'];
  const categoryMap = {};
  for (const name of cats) {
    const cat = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    categoryMap[name] = cat.id;
  }

  // 5. Products
  console.log('Seeding products...');
  const productsData = [
    { name: 'Steel Beam I-Section', sku: 'STL-001', cat: 'Steel', uom: 'pcs', reorder: 5 },
    { name: 'M12 Bolt 50mm', sku: 'FST-012', cat: 'Fasteners', uom: 'kg', reorder: 20 },
    { name: 'Copper Wire 2.5mm', sku: 'ELC-102', cat: 'Electrical', uom: 'roll', reorder: 10 },
    { name: 'Cardboard Box Large', sku: 'PKG-005', cat: 'Packaging', uom: 'pcs', reorder: 100 },
    { name: 'Torque Wrench', sku: 'TOL-77', cat: 'Tools', uom: 'pcs', reorder: 2 },
    // Simplified to 5 for the seed script, but realistic.
  ];

  const productMap = {};
  for (const p of productsData) {
    const prod = await prisma.product.create({
      data: {
        name: p.name,
        sku: p.sku,
        categoryId: categoryMap[p.cat],
        unitOfMeasure: p.uom,
        reorderMin: p.reorder,
      },
    });
    productMap[p.sku] = prod.id;
  }

  // 6. Stock Moves (Initial state)
  console.log('Seeding initial stock...');
  await prisma.stockMove.create({
    data: {
      productId: productMap['STL-001'],
      toLocationId: shelfA.id,
      quantity: 50,
      type: 'RECEIPT',
      note: 'Initial seed stock',
    },
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
