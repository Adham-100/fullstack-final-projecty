const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // who wrote the post (reference to the user)
  text: { type: String, required: true },
  image: { type: String, default: "" },
  tags: { type: [String], default: [] },
  // array of the ids of the users who liked the post
  // number of likes = likes.length
  likes: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

const Post = mongoose.model("Post", postSchema);

module.exports = Post;
