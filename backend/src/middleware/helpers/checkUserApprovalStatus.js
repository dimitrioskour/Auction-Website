import prisma from '../../prismaClient.js';

const checkUserApprovalStatus = async (req, res, next) => {
  const targetUserId = parseInt(req.params.id, 10);
  const targetUser = await prisma.user.findUnique({
    where: { id: targetUserId }
  });

  if (!targetUser) {
    return res.status(404).json({ error: 'User not found.' });
  }

  if (targetUser.isApproved) {
    return res.status(400).json({ error: 'User is already approved.' });
  }

  req.targetUser = targetUser;
  next();
};

export default checkUserApprovalStatus;