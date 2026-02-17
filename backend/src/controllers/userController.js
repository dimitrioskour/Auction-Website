import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import prisma from "../lib/prismaClient.js";
import { Role } from '@prisma/client';
import { categoryMap } from '../middleware/validation/categoryMap.js';

export const getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user.id;

    const targetUserId = id ? Number(id) : currentUserId;

    if (id && targetUserId !== currentUserId && req.user.role !== "ADMIN") {
      return res.status(403).json({ error: "Unauthorized profile access" });
    }

    const user = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: {
        id: true,
        username: true,
        email: true,
        firstname: true,
        lastname: true,
        phonenumber: true,
        geolocation: true,
        address: true,
        afm: true,
        buyRating:  true,
        salesRating: true,
        salesCount: true,
        isApproved: true,
        role: true,
        createdAt: true
      }
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      firstname: user.firstname,
      lastname: user.lastname,
      phonenumber: user.phonenumber,
      geolocation: user.geolocation,
      address: user.address,
      afm: user.afm,
      buyRating:  user.buyRating,
      salesRating: user.salesRating,
      salesCount: user.salesCount,
      role: user.role,
      isApproved: user.isApproved,
      createdAt: true,
      message: user.isApproved
        ? null
        : 'Your account is pending admin approval.'
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const targetUserId = req.user.role === Role.ADMIN ? (Number(req.params.id) || req.user.id): req.user.id;
    const updates = req.body;

    const currentUser = await prisma.user.findUnique({ where: { id: targetUserId } });
    if (!currentUser) return res.status(404).json({ error: "User not found" });

    // Check if critical fields changed
    const criticalChanged =
      (updates.afm && updates.afm !== currentUser.afm) ||
      (updates.firstname && updates.firstname !== currentUser.firstname) ||
      (updates.lastname && updates.lastname !== currentUser.lastname);

    if (criticalChanged) {
      updates.isApproved = false;
      updates.approvedAt = null;
      updates.approvedBy = null;
    }

    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: targetUserId },
      data: updates,
      select: {
        id: true,
        username: true,
        email: true,
        firstname: true,
        lastname: true,
        phonenumber: true,
        geolocation: true,
        address: true,
        afm: true,
        isApproved: true,
        approvedAt: true,
        approvedBy: true,
        role: true
      }
    });

    res.json({ user: updatedUser });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const fields = error.meta?.target?.join(", ") || "field";
      return res.status(409).json({ error: `${fields} already in use` });
    }

    console.error("Error updating user:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const targetUserId = req.user.role === Role.ADMIN ? (Number(req.params.id)): req.user.id;

    const user = await prisma.user.findUnique({ where: { id: targetUserId } });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.role === Role.ADMIN) {
      return res.status(403).json({ error: 'Cannot delete admin users' });
    }

    await prisma.user.delete({ where: { id: Number(targetUserId) } });

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getMyListings = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status, successful } = req.query;

    const where = { sellerId: userId };

    if (status === "active") {
      where.end = { gt: new Date() }; // still running
    } else if (status === "ended") {
      where.end = { lte: new Date() }; // already ended
      if (successful === "true") {
        where.buyerId = { not: null }; // sold to someone
      }
    }

    const listings = await prisma.item.findMany({
      where,
      orderBy: { end: "desc" },
      select: {
        id: true,
        name: true,
        currently: true,
        buyPrice: true,
        numBids: true,
        start: true,
        end: true,
        createdAt: true,
        buyerId: true
      }
    });

    res.json({ listings });
  } catch (error) {
    console.error("Error fetching listings:", error);
    res.status(500).json({ error: "Failed to fetch listings" });
  }
};

export const getMyPurchases = async (req, res) => {
  try {
    const userId = req.user.id;
    const { category, subcategory, since, until } = req.query;

    const where = {};

    if (category) {
      if (!categoryMap[category]) {
        return res.status(400).json({ error: "Invalid category" });
      }
      where.category = category;

      if (subcategory) {
        if (!categoryMap[category].includes(subcategory)) {
          return res.status(400).json({ error: "Invalid subcategory for this category" });
        }
        where.subcategory = subcategory;
      }
    }

    if (since || until) {
      where.end = {};
      if (since) where.end.gte = new Date(since);
      if (until) where.end.lte = new Date(until);
    }

    const purchases = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        purchases: {
          where,
          orderBy: { end: "desc" },
          select: {
            id: true,
            name: true,
            sellerId: true,
            category: true,
            subcategory: true,
            currently: true,
            buyPrice: true,
            end: true,
          },
        },
      },
    });

    res.json({ purchases: purchases?.purchases || [] });
  } catch (error) {
    console.error("Error fetching purchases:", error);
    res.status(500).json({ error: "Failed to fetch purchases" });
  }
};

export const rateUser = async (req, res) => {
  const raterId = req.user.id;
  const { targetUserId, rating, context } = req.body;

  if (!['buyer', 'seller'].includes(context)) {
    return res.status(400).json({ error: 'Context must be buyer or seller' });
  }

  if (typeof rating !== 'number' || rating < 0 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be a number between 0 and 5' });
  }

  if (raterId === targetUserId) {
    return res.status(400).json({ error: 'You cannot rate yourself' });
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: targetUserId } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    let updateData = {};

    if (context === 'seller') {
      const salesRating = (user.salesRating * user.salesRatingCount + rating) / (user.salesRatingCount + 1);
      const salesRatingCount = user.salesRatingCount + 1;

      updateData = { salesRating, salesRatingCount };
    } else if (context === 'buyer') {
      const buyRating = (user.buyRating * user.buyRatingCount + rating) / (user.buyRatingCount + 1);
      const buyRatingCount = user.buyRatingCount + 1;

      updateData = { buyRating, buyRatingCount };
    }

    const updatedUser = await prisma.user.update({
      where: { id: targetUserId },
      data: updateData,
    });

    res.status(200).json({ message: 'Rating submitted', updatedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
