import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API, config, handleError, cleanSession } from "../api";
import { notificationSlice } from "../redux/notificationSlice";
import { themeSlice } from "../redux/themeSlice";

const Navbar = () => {
  const [text, setText] = useState("");
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  // Real-time simulation:
  // ask the backend for the notifications every 5 seconds
  useEffect(() => {
    const getNotifications = () => {
      axios
        .get(`${API}/notifications`, config())
        .then((res) =>
          dispatch(notificationSlice.actions.setNotifications(res.data.data))
        )
        .catch((err) => handleError(err));
    };

    getNotifications(); // first time
    const interval = setInterval(getNotifications, 5000);

    // cleanup: stop the interval when the component unmounts
    return () => clearInterval(interval);
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault(); // don't refresh the page
    if (text !== "") {
      // encodeURIComponent because the text can have a space or # or ?
      window.location.href = `/search/${encodeURIComponent(text)}`;
    }
  };

  return (
    <nav className="my-navbar">
      <div className="container d-flex flex-wrap align-items-center gap-2 py-2">
        <Link to="/" className="logo me-auto">
          SocialApp
        </Link>

        <form className="search-form d-flex gap-2" onSubmit={handleSearch}>
          <input
            type="text"
            className="form-control"
            placeholder="Search users or posts"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn btn-light" type="submit">
            Search
          </button>
        </form>

        <button
          className="btn btn-outline-light"
          onClick={() => dispatch(themeSlice.actions.toggleTheme())}
        >
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
        <button className="btn btn-outline-light" onClick={cleanSession}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
