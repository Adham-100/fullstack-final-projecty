const Notification = require("../models/Notification");

// Called when someone likes, comments or sends a message
const createNotification = async (userId, fromId, type, linkId) => {
  // don't notify the user about his own actions
  if (userId === fromId) {
    return;
  }
  const notification = new Notification({ userId, fromId, type, linkId });
  await notification.save();
};

module.exports = createNotification;
