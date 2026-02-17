const User = require("../models/userModel");

exports.getProfile = async (req, res) => {
  const user = await User.findByPk(req.user.id, {
    attributes: { exclude: ["password"] },
  });

  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const { name } = req.body;

  const user = await User.findByPk(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name || user.name;
  await user.save();

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
  });
};
