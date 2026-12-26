import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { API, getMessage } from "../api";
import { authSlice } from "../redux/authSlice";

const Login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/auth/login`, user)
      .then((res) => {
        // save the token and the user in redux + localStorage.
        // App.js will see the token and open the Home page
        dispatch(authSlice.actions.login(res.data.data));
      })
      .catch((err) => setError(getMessage(err)));
  };

  return (
    <div className="auth-page">
      <form className="card p-4 auth-card" onSubmit={handleSubmit}>
        <h2 className="mb-3">Login</h2>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          className="form-control mb-3"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          required
        />
        <label htmlFor="password">Password</label>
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
          Login
        </button>
        <div>
          Don't have an account? <Link to="/register">Register</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
