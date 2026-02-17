import prisma from "../lib/prismaClient.js";

export const getAllUsers = async (req, res) => {
  try {
    const { isApproved } = req.query;

    const where = {};
    if (isApproved === "true") {
      where.isApproved = true;
    } else if (isApproved === "false") {
      where.isApproved = false;
    }

    const users = await prisma.user.findMany({
      where,
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        username: true,
        email: true,
        firstname: true,
        lastname: true,
        phonenumber: true,
        address: true,
        afm: true,
        isApproved: true,
        role: true,
        createdAt: true,
      },
    });

    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const changeUserStatus = async (req, res) => {
  try {
    const adminId = req.user.id;
    const userId = Number(req.params.id);
    console.log("Id for approval: ", userId);
    const { isApproved } = req.body;

    if (typeof isApproved !== 'boolean') {
      return res.status(400).json({ error: 'isApproved must be true or false' });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { 
        isApproved,
        approvedAt: new Date(),
        approvedBy: adminId
       }
    });

    res.json({
      message: `User ${isApproved ? 'approved' : 'disapproved'} successfully`,
      user: updatedUser
    });
  } catch (error) {
    console.error("Change status error:", error);
    res.status(500).json({ error: "Server error" });
  }
}