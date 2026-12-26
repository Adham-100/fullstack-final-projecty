const User = require("../models/User");

// GET /api/users/:id
const getUser = async (req, res, next) => {
  try {
    // password: 0 and email: 0 means return everything except them
    const user = await User.findOne(
      { _id: req.params.id },
      { password: 0, email: 0 }
    );
    if (!user) {
      return res.status(404).jsend.fail({ message: "User not found" });
    }
    res.jsend.success({ user });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/profile
// The user can edit his own profile only, because I take the id from the token
const updateProfile = async (req, res, next) => {
  try {
    const newData = { name: req.body.name, bio: req.body.bio };

    // req.file exists only if the user uploaded a new picture
    if (req.file) {
      newData.image = "/uploads/" + req.file.filename;
    }

    await User.updateOne({ _id: req.user.id }, { $set: newData });

    const user = await User.findOne({ _id: req.user.id }, { password: 0 });
    res.jsend.success({ user });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUser, updateProfile };
