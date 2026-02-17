import prisma from "../lib/prismaClient.js";
import { Role } from '@prisma/client';

export const createListing = async (req, res) => {
  try {
    const {
      name,
      description,
      firstBid,
      buyPrice,
      start,
      end,
      location,
      country,
      category,
      subcategory
    } = req.validated;

    const item = await prisma.item.create({
      data: {
        name,
        description,
        firstBid,
        currently: firstBid,
        buyPrice,
        start,
        end,
        location,
        country,
        category: category,
        subcategory: subcategory,
        sellerId: req.user.id
      }
    });

    res.status(201).json(item);
  } catch (error) {
    console.error('Error creating item:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const updateListing = async (req, res) => {
  console.log("Incoming update payload:", req.body);
  try {
    const item = req.item;

    //if bids exist and user is not admin -> freeze most fields
    if (item.numBids > 0 && req.user.role !== Role.ADMIN) {
      //only allow description updates
      const { description } = req.validated;
      if (!description) {
        return res.status(400).json({
          error: "Item is locked after bids. Only description can be updated."
        });
      }

      const updated = await prisma.item.update({
        where: { id: item.id },
        data: { description }
      });

      return res.json(updated);
    }

    //otherwise allow full validated update
    const updated = await prisma.item.update({
      where: { id: item.id },
      data: req.validated
    });

    res.json(updated);
  } catch (err) {
    console.error("Error updating item:", err);
    res.status(500).json({ error: "Server error" });
  }
};


export const deleteListing = async (req, res) => {
  try {
    const item = req.item;

    //if bids exist and user is not admin -> block deletion
    if (item.numBids > 0 && req.user.role !== Role.ADMIN) {
      return res.status(400).json({
        error: "Cannot delete item after bids have been placed"
      });
    }

    await prisma.item.delete({
      where: { id: item.id }
    });

    res.json({ success: true, message: "Item deleted successfully" });
  } catch (err) {
    console.error("Error deleting item:", err);
    res.status(500).json({ error: "Server error" });
  }
};