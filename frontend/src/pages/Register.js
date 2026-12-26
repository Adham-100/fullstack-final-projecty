import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { API, getMessage } from "../api";
import { authSlice } from "../redux/authSlice";

const Register = () => {
  // one state object for all the inputs, like the form handling session
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/auth/register`, user)
      .then((res) => {
        // the backend returns a token, so the user is logged in directly
        dispatch(authSlice.actions.login(res.data.data));
      })
      .catch((err) => setError(getMessage(err)));
  };

  return (
    <div className="auth-page">
      <form className="card p-4 auth-card" onSubmit={handleSubmit}>
        <h2 className="mb-3">Create account</h2>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          className="form-control mb-3"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
          required
        />
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          className="form-control mb-3"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          required
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          className="form-control mb-3"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          required
        />
        <label htmlFor="password">Password (8 characters or more)</label>
        <input
          id="password"
          type="password"
          className="form-control mb-3"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          required
        />
        {error && <p className="text-danger">{error}</p>}
        <button className="btn btn-primary w-100 mb-3" type="submit">
          Register
        </button>
        <div>
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
