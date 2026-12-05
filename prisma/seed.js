const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeding process...');

  // پاکسازی دیتابیس از داده‌های قبلی (اختیاری اما برای شروع تمیز بهتر است)
  // توجه: ترتیب حذف باید برعکس ترتیب وارد کردن باشد
  console.log('Cleaning up existing data...');
  await prisma.cart.deleteMany();
  await prisma.otp.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // تابع کمکی برای خواندن فایل‌های JSON
  const readJson = (fileName) => {
    const filePath = path.join(__dirname, fileName);
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
    console.warn(`⚠️ Warning: ${fileName} not found. Skipping...`);
    return [];
  };

  // ۱. وارد کردن کاربران (Users)
  console.log('Seeding Users...');
  const users = readJson('user.json');
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email || 'temp@email.com' }, // فرض بر این است که email یا id منحصر به فرد است
      update: {},
      create: user,
    });
  }

  // ۲. وارد کردن محصولات (Products)
  console.log('Seeding Products...');
  const products = readJson('product.json');
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: product,
    });
  }

  // ۳. وارد کردن OTP ها
  console.log('Seeding OTPs...');
  const otps = readJson('otp.json');
  for (const otp of otps) {
    await prisma.otp.upsert({
      where: { id: otp.id },
      update: {},
      create: otp,
    });
  }

  // ۴. وارد کردن سبد خرید (Carts)
  console.log('Seeding Carts...');
  const carts = readJson('cart.json');
  for (const cart of carts) {
    await prisma.cart.upsert({
      where: { id: cart.id },
      update: {},
      create: cart,
    });
  }

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
