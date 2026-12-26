const Notification = require("../models/Notification");
const { getUsers, findUser } = require("../utils/getUsers");

// GET /api/notifications
const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(30);
    const users = await getUsers(notifications.map((item) => item.fromId));

    const result = notifications.map((item) => ({
      _id: item._id,
      type: item.type,
      linkId: item.linkId,
      read: item.read,
      createdAt: item.createdAt,
      user: findUser(users, item.fromId),
    }));

    // the number that we show in the red badge
    const unread = await Notification.countDocuments({
      userId: req.user.id,
      read: false,
    });

    res.jsend.success({ notifications: result, unread });
  } catch (err) {
    next(err);
  }
};

// PUT /api/notifications/:id/read  -> make one notification read
const readOne = async (req, res, next) => {
  try {
    await Notification.updateOne(
      { _id: req.params.id, userId: req.user.id },
      { $set: { read: true } }
    );
    res.jsend.success({ message: "Done" });
  } catch (err) {
    next(err);
  }
};

// PUT /api/notifications/read  -> make all my notifications read
const readAll = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { userId: req.user.id, read: false },
      { $set: { read: true } }
    );
    res.jsend.success({ message: "Done" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNotifications, readOne, readAll };
