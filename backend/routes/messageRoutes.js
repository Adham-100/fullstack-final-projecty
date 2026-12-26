const express = require("express");
const router = express.Router();

const messageController = require("../controllers/messageController");
const authenticateToken = require("../middleware/authenticateToken");
const validate = require("../middleware/validate");
const { textSchema } = require("../utils/schemas");

router.use(authenticateToken);

router.get("/", messageController.getConversations);
router.post("/start/:userId", messageController.startConversation);
router.get("/:id", messageController.getMessages);
router.post("/:id", validate(textSchema), messageController.sendMessage);

module.exports = router;
