const mongoose = require("mongoose");

// The shape of every user in the "users" collection
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  // unique = two users can't have the same username or the same email
  username: { type: String, required: true, unique: true, lowercase: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // the hashed password, not the real one
  bio: { type: String, default: "" },
  image: { type: String, default: "" }, // path of the profile picture
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
