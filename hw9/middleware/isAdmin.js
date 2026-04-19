export const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Доступ запрещён",
      });
    }

    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
