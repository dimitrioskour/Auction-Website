import { Role } from "@prisma/client";

const adminCheck = (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (req.user.role !== Role.ADMIN) return res.status(403).json({ error: 'Forbidden' });
  next();
};

export default adminCheck;