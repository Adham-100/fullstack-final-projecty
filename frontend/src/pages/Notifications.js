import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API, config, handleError } from "../api";
import { notificationSlice } from "../redux/notificationSlice";
import Avatar from "../components/Avatar";

// The text of every notification type
const texts = {
  like: "liked your post",
  comment: "commented on your post",
  message: "sent you a message",
};

// There is no useEffect here because the Navbar already gets
// the notifications every 5 seconds and saves them in redux
const Notifications = () => {
  const items = useSelector((state) => state.notifications.items);
  const dispatch = useDispatch();

  const handleReadOne = (id) => {
    dispatch(notificationSlice.actions.readOne(id));
    axios
      .put(`${API}/notifications/${id}/read`, {}, config())
      .catch((err) => handleError(err));
  };

  const handleReadAll = () => {
    dispatch(notificationSlice.actions.readAll());
    axios
      .put(`${API}/notifications/read`, {}, config())
      .catch((err) => handleError(err));
  };

  return (
    <div className="card p-3">
      <div className="d-flex align-items-center mb-3">
        <h5 className="me-auto mb-0">Notifications</h5>
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={handleReadAll}
        >
          Mark all as read
        </button>
      </div>

      {items.map((item) => (
        // message -> open the chat, like or comment -> open the post
        <Link
          key={item._id}
          to={
            item.type === "message"
              ? `/messages/${item.linkId}`
              : `/posts/${item.linkId}`
          }
          className={item.read ? "notification" : "notification unread"}
          onClick={() => handleReadOne(item._id)}
        >
          <Avatar user={item.user} />
          <div>
            <b>{item.user ? item.user.name : "Someone"}</b> {texts[item.type]}
            <div className="small-text">
              {new Date(item.createdAt).toLocaleString()}
            </div>
          </div>
        </Link>
      ))}
      {items.length === 0 && <p className="mb-0">No notifications yet.</p>}
    </div>
  );
};

export default Notifications;
