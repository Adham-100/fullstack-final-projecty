const User = require("../models/User");
const Post = require("../models/Post");
const { preparePosts } = require("./postController");

// GET /api/search?q=ahmed
const search = async (req, res, next) => {
  try {
    if (!req.query.q) {
      return res.status(400).jsend.fail({ message: "Write something to search" });
    }
    // lowercase so "Ahmed" and "ahmed" give the same result
    const q = req.query.q.toString().toLowerCase();

    // I get the data then use the JavaScript filter + includes on it.
    // This is easy to understand and good for a small project,
    // but with a very big database it will be slow.
    const allUsers = await User.find({}, { name: 1, username: 1, image: 1 });
    const users = allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(q) || user.username.includes(q)
    );

    const allPosts = await Post.find({}).sort({ createdAt: -1 });
    const posts = allPosts.filter(
      (post) => post.text.toLowerCase().includes(q) || post.tags.includes(q)
    );

    // slice(0, 20) = the first 20 results only
    res.jsend.success({
      users: users.slice(0, 20),
      posts: await preparePosts(posts.slice(0, 20)),
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { search };
