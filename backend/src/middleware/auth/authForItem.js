import prisma from "../../lib/prismaClient.js";
import { Role } from "@prisma/client";

// Generic authorization for item manipulation by User or Admin
const authorizeForItem = async (req, res, next) => {
  try {
    console.log("auth for item received:", req.body);
    const itemId = parseInt(req.params.id);

    // Fetch item with sellerId
    const item = await prisma.item.findUnique({
      where: { id: itemId },
      select: {
        id: true,
        sellerId: true,
        numBids: true
       }
    });

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    // Allow if user is the seller or has ADMIN role
    if (item.sellerId === req.user.id || req.user.role === Role.ADMIN) {
      req.item = item; // attach for downstream use
      return next();
    }

    return res.status(403).json({ error: "Not authorized" });
  } catch (err) {
    console.error("Authorization error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export default authorizeForItem;