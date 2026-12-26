const express = require("express");
const router = express.Router();

const notificationController = require("../controllers/notificationController");
const authenticateToken = require("../middleware/authenticateToken");

router.use(authenticateToken);

router.get("/", notificationController.getNotifications);
router.put("/read", notificationController.readAll);
router.put("/:id/read", notificationController.readOne);

module.exports = router;
