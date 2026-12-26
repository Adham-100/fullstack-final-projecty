import React from "react";
import { SERVER } from "../api";

// The profile picture. If the user has no picture, show the first letter
// of his name inside a circle.
const Avatar = (props) => {
  const { user } = props;

  if (user && user.image) {
    return <img className="avatar" src={SERVER + user.image} alt={user.name} />;
  }

  return <div className="avatar">{user ? user.name[0].toUpperCase() : "?"}</div>;
};

export default Avatar;
