import React from "react";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import SinglePost from "./pages/SinglePost";
import Messages from "./pages/Messages";
import Notifications from "./pages/Notifications";
import Search from "./pages/Search";
import PageNotFound from "./pages/PageNotFound";

function App() {
  const token = useSelector((state) => state.auth.token);
  const theme = useSelector((state) => state.theme.mode); // "light" or "dark"

  // Protected routes (conditional rendering):
  // if there is no token, any url except /register opens the Login page
  if (!token) {
    return (
      <div className={`App ${theme}`}>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    );
  }

  // the user is logged in
  return (
    <div className={`App ${theme}`}>
      <Navbar />
      <div className="container py-3">
        <div className="row">
          {/* on mobile every column takes the full width (12),
              on medium screens and bigger: 3 for sidebar and 9 for the page */}
          <div className="col-12 col-md-3 mb-3">
            <Sidebar />
          </div>
          <div className="col-12 col-md-9">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Home />} />
              <Route path="/register" element={<Home />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/posts/:id" element={<SinglePost />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/messages/:id" element={<Messages />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/search/:text" element={<Search />} />
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
