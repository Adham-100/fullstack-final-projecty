const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Notification = require("../models/Notification");
const { getUsers, findUser } = require("../utils/getUsers");
const { filterSchema } = require("../utils/schemas");
const createNotification = require("../utils/createNotification");

// Takes posts from the database and adds the user data and the comments count
const preparePosts = async (posts) => {
  const users = await getUsers(posts.map((post) => post.userId));
  const result = [];

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const commentsCount = await Comment.countDocuments({ postId: post._id });

    result.push({
      _id: post._id,
      text: post.text,
      image: post.image,
      tags: post.tags,
      likes: post.likes,
      createdAt: post.createdAt,
      user: findUser(users, post.userId),
      commentsCount: commentsCount,
    });
  }

  return result;
};

// "react node" -> ["react", "node"]
const makeTags = (tags) => {
  if (!tags) {
    return [];
  }
  return tags
    .toLowerCase()
    .split(" ")
    .filter((tag) => tag !== "");
};

// GET /api/posts?page=1&limit=5&tag=react&userId=123
const getPosts = async (req, res, next) => {
  try {
    const { error, value } = filterSchema.validate(req.query);
    if (error) {
      return res.status(400).jsend.fail({ message: error.details[0].message });
    }
    const { page, limit, tag, userId } = value;

    // empty filter {} returns all the posts
    const filter = {};
    if (tag) {
      filter.tags = tag; // direct match: posts that have this tag in the array
    }
    if (userId) {
      filter.userId = userId;
    }

    // Pagination: page 1 skips 0 posts, page 2 skips 5 posts ...
    const posts = await Post.find(filter)
      .sort({ createdAt: -1 }) // the newest first
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Post.countDocuments(filter);

    res.jsend.success({
      posts: await preparePosts(posts),
      page: page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/posts/:id
const getSinglePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({ _id: req.params.id });
    if (!post) {
      return res.status(404).jsend.fail({ message: "Post not found" });
    }
    const result = await preparePosts([post]);
    res.jsend.success({ post: result[0] });
  } catch (err) {
    next(err);
  }
};

// POST /api/posts
const createPost = async (req, res, next) => {
  try {
    const post = new Post({
      userId: req.user.id, // from the token
      text: req.body.text,
      tags: makeTags(req.body.tags),
      image: req.file ? "/uploads/" + req.file.filename : "",
    });
    await post.save();

    const result = await preparePosts([post]);
    res.status(201).jsend.success({ post: result[0] });
  } catch (err) {
    next(err);
  }
};

// PUT /api/posts/:id
const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({ _id: req.params.id });
    if (!post) {
      return res.status(404).jsend.fail({ message: "Post not found" });
    }
    // Authorization: only the owner can edit the post
    if (post.userId !== req.user.id) {
      return res.status(403).jsend.fail({ message: "This is not your post" });
    }

    post.text = req.body.text;
    post.tags = makeTags(req.body.tags);
    await post.save();

    const result = await preparePosts([post]);
    res.jsend.success({ post: result[0] });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/posts/:id
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({ _id: req.params.id });
    if (!post) {
      return res.status(404).jsend.fail({ message: "Post not found" });
    }
    if (post.userId !== req.user.id) {
      return res.status(403).jsend.fail({ message: "This is not your post" });
    }

    await Post.deleteOne({ _id: req.params.id });
    // delete everything that belongs to this post too
    await Comment.deleteMany({ postId: req.params.id });
    await Notification.deleteMany({ linkId: req.params.id });

    res.jsend.success({ message: "Post deleted" });
  } catch (err) {
    next(err);
  }
};

// PUT /api/posts/:id/like
// The same route for like and unlike
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({ _id: req.params.id });
    if (!post) {
      return res.status(404).jsend.fail({ message: "Post not found" });
    }

    if (post.likes.includes(req.user.id)) {
      // already liked -> remove my id from the array (unlike)
      await Post.updateOne({ _id: post._id }, { $pull: { likes: req.user.id } });
    } else {
      // $addToSet adds my id only if it is not there, so no one can like twice
      await Post.updateOne(
        { _id: post._id },
        { $addToSet: { likes: req.user.id } }
      );
      await createNotification(
        post.userId,
        req.user.id,
        "like",
        post._id.toString()
      );
    }

    const newPost = await Post.findOne({ _id: post._id });
    res.jsend.success({ likes: newPost.likes });
  } catch (err) {
    next(err);
  }
};

// GET /api/posts/:id/comments
const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ postId: req.params.id }).sort({
      createdAt: 1,
    });
    const users = await getUsers(comments.map((comment) => comment.userId));

    const result = comments.map((comment) => ({
      _id: comment._id,
      text: comment.text,
      createdAt: comment.createdAt,
      user: findUser(users, comment.userId),
    }));

    res.jsend.success({ comments: result });
  } catch (err) {
    next(err);
  }
};

// POST /api/posts/:id/comments
const addComment = async (req, res, next) => {
  try {
    const post = await Post.findOne({ _id: req.params.id });
    if (!post) {
      return res.status(404).jsend.fail({ message: "Post not found" });
    }

    const comment = new Comment({
      postId: req.params.id,
      userId: req.user.id,
      text: req.body.text,
    });
    await comment.save();

    await createNotification(
      post.userId,
      req.user.id,
      "comment",
      post._id.toString()
    );

    const users = await getUsers([req.user.id]);
    res.status(201).jsend.success({
      comment: {
        _id: comment._id,
        text: comment.text,
        createdAt: comment.createdAt,
        user: users[0],
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  preparePosts,
  getPosts,
  getSinglePost,
  createPost,
  updatePost,
  deletePost,
  likePost,
  getComments,
  addComment,
};
