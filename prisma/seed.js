import bcrypt from 'bcrypt';
import prisma from '../src/config/db.js';

async function main() {
  console.log('Starting database seed...');

  // 1. Clear all tables and reset auto-increment IDs
  await prisma.$executeRaw`
    TRUNCATE TABLE
      "Watchlist",
      "Bid",
      "Listing",
      "Category",
      "User"
    RESTART IDENTITY CASCADE
  `;

  console.log('Existing records cleared.');

  // 2. Hash passwords
  const hashedPassword = await bcrypt.hash('Password123!', 10);

  // 3. Create required users
  const alice = await prisma.user.create({
    data: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: hashedPassword,
      role: 'USER'
    }
  });

  await prisma.user.create({
    data: {
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: hashedPassword,
      role: 'USER'
    }
  });

  await prisma.user.create({
    data: {
      name: 'Carol White',
      email: 'carol@example.com',
      password: hashedPassword,
      role: 'USER'
    }
  });

  console.log('Users created.');

  // 4. Create required categories
  const electronics = await prisma.category.create({
    data: { name: 'Electronics' }
  });

  const furniture = await prisma.category.create({
    data: { name: 'Furniture' }
  });

  const collectibles = await prisma.category.create({
    data: { name: 'Collectibles' }
  });

  console.log('Categories created.');

  // 5. Create required listings owned by Alice
  await prisma.listing.create({
    data: {
      title: 'Vintage Camera',
      startingPrice: '50.00',
      status: 'OPEN',
      sellerId: alice.id,
      categoryId: collectibles.id
    }
  });

  await prisma.listing.create({
    data: {
      title: 'Office Desk',
      startingPrice: '120.00',
      status: 'OPEN',
      sellerId: alice.id,
      categoryId: furniture.id
    }
  });

  console.log('Listings created.');
  console.log('Database seeded successfully!');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
