export const checkMustChangePassword = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (user.mustChangePassword) {
      return res.status(403).json({
        message: "Необходимо сменить пароль",
      });
    }

    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
