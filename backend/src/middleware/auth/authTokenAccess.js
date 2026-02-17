import jwt from "jsonwebtoken";
import prisma from '../../lib/prismaClient.js';

const authTokenAccess = (req, res, next) => {
  if (!process.env.ACCESS_TOKEN_SECRET) {
    throw new Error("ACCESS_TOKEN_SECRET is not defined at runtime");
  }

  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, async (err, payload) => {
    if (err) {
      console.error("JWT verify error:", err);
      return res.status(403).json({ error: err.message });
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, email: true, role: true, isApproved: true }
    });

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    req.user = user; // attach full user object
    next();
  });
};

export default authTokenAccess;