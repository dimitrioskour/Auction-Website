import prisma from "../lib/prismaClient.js";
import { categoryMap } from "../middleware/validation/categoryMap.js";

export const getListingById = async (req, res) => {
  try {
    const itemId = parseInt(req.params.id);

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: {
        seller: { select: { id: true, username: true, salesRating: true , salesCount: true } },
        bids: {
          select: {
            amount: true,
            createdAt: true
          },
          orderBy: { createdAt: "desc" }
        }
      }
    });

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json(item);
  } catch (err) {
    console.error("Error fetching listing:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export async function searchListings(req, res) {
  const { q, status, category, subcategory, minPrice, maxPrice, page = 1, limit = 20 } = req.query;
  const skip = (page - 1) * limit;

  try {
    // Step 1: Build base where object
    const where = {};

    // Status filter
    const now = new Date();
    if (status === "active") {
      where.start = { lte: now };
      where.end = { gt: now };
    } else if (status === "upcoming") {
      where.start = { gt: now };
    } else if (status === "ended") {
      where.end = { lte: now };
    }

    // Category filters
    if (category) where.category = category;
    if (subcategory) where.subcategory = subcategory;

    // Price filters
    if (minPrice || maxPrice) {
      where.currently = {};
      if (minPrice) where.currently.gte = Number(minPrice);
      if (maxPrice) where.currently.lte = Number(maxPrice);
    }

    // Step 2: Fetch candidates (without search filter yet)
    const listings = await prisma.item.findMany({
      where,
      skip,
      take: Number(limit),
      orderBy: { end: "asc" },
      select: {
        id: true,
        name: true,
        description: true,
        currently: true,
        buyPrice: true,
        start: true,
        end: true,
        seller: { select: { id: true, username: true, salesRating: true, salesCount: true } },
      },
    });

    // Step 3: Apply case-insensitive search in JS
    let filtered = listings;
    if (q) {
      const query = q.toLowerCase();
      filtered = listings.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          (item.description && item.description.toLowerCase().includes(query))
      );
    }

    res.json({ listings: filtered });
  } catch (err) {
    console.error("Error searching listings:", err);
    res.status(500).json({ error: "Search failed" });
  }
}

export const getSellerById = async (req, res) => {
  try {
    const sellerId = parseInt(req.params.id);

    const seller = await prisma.user.findUnique({
      where: { id: sellerId },
      select: {
        id: true,
        username: true,
        createdAt: true,
        salesRating: true,
        listings: {
          where: { end: { gt: new Date() } },
          select: {
            id: true,
            name: true,
            currently: true,
            buyPrice: true,
            end: true
          }
        }
      }
    });

    if (!seller) {
      return res.status(404).json({ error: "Seller not found" });
    }

    res.json(seller);
  } catch (err) {
    console.error("Error fetching seller:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getCategories = (req, res) => {
  try {
    res.json({
      success: true,
      categories: categoryMap,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to load categories" });
  }
};