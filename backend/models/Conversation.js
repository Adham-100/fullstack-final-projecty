const mongoose = require("mongoose");

// A conversation is a chat between two users.
// The messages are saved in another collection (see Message.js)
const conversationSchema = new mongoose.Schema({
  members: { type: [String], required: true }, // the ids of the 2 users
  lastMessage: { type: String, default: "" }, // to show it in the conversations list
  updatedAt: { type: Date, default: Date.now }, // to sort the conversations
});

const Conversation = mongoose.model("Conversation", conversationSchema);

module.exports = Conversation;
