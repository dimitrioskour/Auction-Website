const approvalCheck = (req, res, next) => {
  if (!req.user.isApproved) {
    return res.status(403).json({ error: 'Your account is pending admin approval.' });
  }
  next();
};

export default approvalCheck;