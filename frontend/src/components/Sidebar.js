import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import Avatar from "./Avatar";

const Sidebar = () => {
  const user = useSelector((state) => state.auth.user);
  const unread = useSelector((state) => state.notifications.unread);

  return (
    <div className="card sidebar p-3">
      <div className="d-flex align-items-center gap-2 mb-3">
        <Avatar user={user} />
        <div>
          <b>{user.name}</b>
          <div className="small-text">@{user.username}</div>
        </div>
      </div>

      {/* NavLink adds the class "active" to the page that is open now */}
      <div className="nav nav-pills flex-row flex-md-column">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
        <NavLink className="nav-link" to={`/profile/${user._id}`}>
          My profile
        </NavLink>
        <NavLink className="nav-link" to="/messages">
          Messages
        </NavLink>
        <NavLink className="nav-link" to="/notifications">
          Notifications{" "}
          {/* short circuit: show the badge only if there is unread */}
          {unread > 0 && <span className="badge bg-danger">{unread}</span>}
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
