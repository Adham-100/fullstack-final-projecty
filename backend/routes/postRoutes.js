const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");
const authenticateToken = require("../middleware/authenticateToken");
const upload = require("../middleware/upload");
const validate = require("../middleware/validate");
const { postSchema, textSchema } = require("../utils/schemas");

router.use(authenticateToken);

// CRUD of the posts
router.get("/", postController.getPosts);
router.get("/:id", postController.getSinglePost);
router.post(
  "/",
  upload.single("image"),
  validate(postSchema),
  postController.createPost
);
router.put("/:id", validate(postSchema), postController.updatePost);
router.delete("/:id", postController.deletePost);

// like and comments
router.put("/:id/like", postController.likePost);
router.get("/:id/comments", postController.getComments);
router.post("/:id/comments", validate(textSchema), postController.addComment);

module.exports = router;
