import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const now = Date.now();
  const days = [6, 5, 4, 3, 2, 1, 0];

  for (const day of days) {
    await prisma.goldSnapshot.create({
      data: {
        source: "seed",
        symbol: "AU99.99",
        accountGoldBuy: 563 + day * 1.2,
        accountGoldSell: 567 + day * 1.22,
        marketPrice: 565 + day * 1.19,
        todayChange: day === 0 ? 0.92 : (Math.random() - 0.5) * 2.2,
        capturedAt: new Date(now - day * 24 * 60 * 60 * 1000)
      }
    });
  }

  await prisma.alertRule.createMany({
    data: [
      {
        label: "Breakout guard",
        symbol: "AU99.99",
        direction: "above",
        threshold: 576,
        isEnabled: true
      },
      {
        label: "Pullback watch",
        symbol: "AU99.99",
        direction: "below",
        threshold: 560,
        isEnabled: true
      }
    ],
    skipDuplicates: true
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
