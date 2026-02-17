import prisma from "../lib/prismaClient.js";
import { Role } from "@prisma/client";

export const placeBid = async (req, res) => {
  try {
    console.log("Bid route hit:", req.method, req.url);
    const itemId = parseInt(req.params.id, 10);
    const { amount } = req.body;
    const userId = req.user.id;
    
    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: { bids: { orderBy: { amount: 'desc' }, take: 1 } }
    });
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found.' });
    }
    
    if (new Date() < item.start){
      return res.status(400).json({ error: 'Auction of item has not started.' });
    }

    if (new Date() > item.end) {
      return res.status(400).json({ error: 'Cannot bid on an expired item.' });
    }
    
    if (item.sellerId === userId) {
      return res.status(403).json({ error: 'You cannot bid on your own item.' });
    }
    
    const highestBid = item.bids[0]?.amount ?? item.currently;
    const minIncrement = 1;
    
    if (amount < highestBid + minIncrement) {
      return res.status(400).json({
        error: `Bid must be at least $${minIncrement} higher than current highest ($${highestBid}).`
      });
    }
    
    if (item.bids[0]?.bidderId === userId) {
      return res.status(400).json({ error: 'You are already the highest bidder.' });
    }
    
    // prevent bids >= buyPrice
    if (item.buyPrice && amount >= item.buyPrice) {
      return res.status(400).json({ error: 'Bid amount meets or exceeds buy-now price. Use buy-now instead.' });
    }

    const newBid = await prisma.bid.create({
      data: { amount, itemId, bidderId: userId }
    });

    await prisma.item.update({
      where: { id: itemId },
      data: {
        currently: amount,
        numBids: { increment: 1}
      }
    });

    res.status(201).json(newBid);
  } catch (error) {
    console.error('Error placing bid:', error);
    res.status(500).json({ error: 'Something went wrong.' });
  }
};

export const buyNow = async (req, res) => {
  try {
    const itemId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    const item = await prisma.item.findUnique({
      where: { id: itemId }
    });

    if (!item) {
      return res.status(404).json({ error: 'Item not found.' });
    }

    if (new Date() > item.end) {
      return res.status(400).json({ error: 'Item has already ended.' });
    }

    if (item.sellerId === userId) {
      return res.status(403).json({ error: 'You cannot buy your own item.' });
    }

    if (!item.buyPrice) {
      return res.status(400).json({ error: 'This item does not have a buy-now option.' });
    }

    await prisma.bid.create({
      data: {
        amount: item.buyPrice,
        itemId,
        bidderId: userId
      }
    });

    await prisma.user.update({
      where: { id: item.sellerId },
      data: {
        salesCount: { increment: 1}
      }
    })

    //update item: set currentPrice, winner, and end auction
    const updatedItem = await prisma.item.update({
      where: { id: itemId },
      data: {
        currently: item.buyPrice,
        buyerId: userId,
        end: new Date()
      }
    });

    res.status(200).json({
      message: 'Item purchased successfully via buy-now.',
      item: updatedItem
    });
  } catch (error) {
    console.error('Error buying item:', error);
    res.status(500).json({ error: 'Something went wrong.' });
  }
};

export const deleteBid = async (req, res) => {//not used
  const { itemId, bidId } = req.params;

  try {
    const bid = await prisma.bid.findUnique({
      where: { id: parseInt(bidId, 10) },
      include: {
        item: {
          include: {
            bids: {
              orderBy: { amount: 'desc' }
            }
          }
        }
      }
    });

    if (!bid || bid.itemId !== parseInt(itemId, 10)) {
      return res.status(404).json({ error: "Bid not found for this item" });
    }

    const isAdmin = req.user.role === Role.ADMIN;
    const isOwner = bid.bidderId === req.user.id;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: "Not authorized" });
    }
    
    // not admin, enforce business rules
    if (!isAdmin) {
      const now = new Date();

      // check 5-minute grace period
      const bidAgeMinutes = (now - bid.createdAt) / (1000 * 60);
      if (bidAgeMinutes > 5) {
        return res.status(400).json({ error: "Bids can only be deleted within 5 minutes of placing them." });
      }

      const hoursUntilEnd = (bid.item.end - now) / (1000 * 60 * 60);
      if (hoursUntilEnd < 24) {
        return res.status(400).json({ error: "Cannot delete bids within 24 hours of auction end." });
      }
    }

    await prisma.bid.delete({ where: { id: bid.id } });

    const remainingBids = bid.item.bids.filter(b => b.id !== bid.id);
    let newHighest = null;

    if (remainingBids.length > 0) {
      newHighest = remainingBids[0];
    }

    await prisma.item.update({
      where: { id: bid.itemId },
      data: {
        currentPrice: newHighest ? newHighest.amount : bid.item.startingPrice
      }
    });

    return res.status(204).send();

  } catch (err) {
    console.error("Error deleting bid:", err);
    res.status(500).json({ error: "Server error while deleting bid" });
  }
};

