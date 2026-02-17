import prisma from "../lib/prismaClient.js";

export const closeExpiredListings = async () => {
  const expiredListings = await prisma.item.findMany({
    where: {
      end: { lte: new Date() },
      buyerId: null
    },
    include: {
      bids: {
        orderBy: { amount: 'desc' },
        take: 1
      }
    }
  });

  for (const item of expiredListings) {
    const highestBid = item.bids[0];

    if (highestBid) {
      await prisma.item.update({
        where: { id: item.id },
        data: { 
          buyerId: highestBid.bidderId,
          currently: highestBid.amount
        }
      });
      await prisma.user.update({
        where: { id: item.sellerId },
        data: {
          salesCount: { increment: 1 }
        }
      });
    } else {
      // No bids — could mark as unsold or leave winnerId null
      await prisma.item.update({
        where: { id: item.id },
        data: { currently: item.firstBid }
      });
    }
  }
};

function parseExpiryDays(envValue, fallback = 7) {
  if (!envValue) return fallback;

  const match = envValue.match(/^(\d+)(d)?$/);
  if (match) {
    return parseInt(match[1], 10);
  }

  return fallback;
}

export const cleanupExpiredTokens = async (
  expiryDays = parseExpiryDays(process.env.REFRESH_TOKEN_EXPIRY)
) => {
  const cutoff = new Date(Date.now() - expiryDays * 24 * 60 * 60 * 1000);

  try {
    const result = await prisma.refreshToken.deleteMany({
      where: {
        createdAt: { lt: cutoff }
      }
    });

    console.log(`🧹 Deleted ${result.count} expired refresh tokens`);
    return result.count;
  } catch (err) {
    console.error("Error cleaning refresh tokens:", err);
    throw err;
  }
};