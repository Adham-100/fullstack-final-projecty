const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // who will receive the notification
  fromId: { type: String, required: true }, // who made the action
  type: { type: String, enum: ["like", "comment", "message"], required: true },
  // id of the post (like & comment) or id of the conversation (message)
  linkId: { type: String, required: true },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;
