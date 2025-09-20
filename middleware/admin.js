export const isOrganizerOrAdmin = (req, res, next) => {
  if (req.user.role === "organizer" || req.user.role === "admin") return next();
  return res.status(403).json({ message: "Access denied" });
};

export const isAdmin = (req, res, next) => {
  if (req.user.role === "admin") return next();
  return res.status(403).json({ message: "Admins only" });
};
