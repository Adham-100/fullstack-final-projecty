const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const authenticateToken = require("../middleware/authenticateToken");
const upload = require("../middleware/upload");
const validate = require("../middleware/validate");
const { profileSchema } = require("../utils/schemas");

// router-level middleware: all the routes below need a token
router.use(authenticateToken);

router.get("/:id", userController.getUser);

// upload must be before validate, because multer is the one that fills
// req.body when the form has a file
router.put(
  "/profile",
  upload.single("image"),
  validate(profileSchema),
  userController.updateProfile
);

module.exports = router;
