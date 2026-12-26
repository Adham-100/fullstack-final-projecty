const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
const User = require("../models/User");
const { getUsers, findUser } = require("../utils/getUsers");
const createNotification = require("../utils/createNotification");

// GET /api/messages  -> all my conversations
const getConversations = async (req, res, next) => {
  try {
    // direct match: my id is inside the members array
    const conversations = await Conversation.find({
      members: req.user.id,
    }).sort({ updatedAt: -1 });

    // from every conversation take the id of the other person
    const otherIds = conversations.map((conversation) =>
      conversation.members.find((id) => id !== req.user.id)
    );
    const users = await getUsers(otherIds);

    const result = conversations.map((conversation, index) => ({
      _id: conversation._id,
      lastMessage: conversation.lastMessage,
      user: findUser(users, otherIds[index]),
    }));

    res.jsend.success({ conversations: result });
  } catch (err) {
    next(err);
  }
};

// POST /api/messages/start/:userId
// Opens the conversation with a user, or creates it if it's the first time
const startConversation = async (req, res, next) => {
  try {
    const otherId = req.params.userId;

    if (otherId === req.user.id) {
      return res.status(400).jsend.fail({ message: "You can't chat with yourself" });
    }
    const otherUser = await User.findOne({ _id: otherId });
    if (!otherUser) {
      return res.status(404).jsend.fail({ message: "User not found" });
    }

    // $all = the array must have the 2 ids
    let conversation = await Conversation.findOne({
      members: { $all: [req.user.id, otherId] },
    });
    if (!conversation) {
      conversation = new Conversation({ members: [req.user.id, otherId] });
      await conversation.save();
    }

    res.jsend.success({ conversationId: conversation._id });
  } catch (err) {
    next(err);
  }
};

// GET /api/messages/:id  -> the messages of one conversation
const getMessages = async (req, res, next) => {
  try {
    // I search with my id too, so I can't read the chats of other people
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      members: req.user.id,
    });
    if (!conversation) {
      return res.status(404).jsend.fail({ message: "Conversation not found" });
    }

    // the last 50 messages, the newest first
    const messages = await Message.find({ conversationId: req.params.id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.jsend.success({ messages });
  } catch (err) {
    next(err);
  }
};

// POST /api/messages/:id  -> send a message
const sendMessage = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      members: req.user.id,
    });
    if (!conversation) {
      return res.status(404).jsend.fail({ message: "Conversation not found" });
    }

    const message = new Message({
      conversationId: req.params.id,
      senderId: req.user.id,
      text: req.body.text,
    });
    await message.save();

    // update the conversation so it becomes the first one in the list
    conversation.lastMessage = req.body.text;
    conversation.updatedAt = Date.now();
    await conversation.save();

    const otherId = conversation.members.find((id) => id !== req.user.id);
    await createNotification(otherId, req.user.id, "message", req.params.id);

    res.status(201).jsend.success({ message });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getConversations,
  startConversation,
  getMessages,
  sendMessage,
};
