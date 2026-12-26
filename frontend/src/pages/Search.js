import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API, config, handleError } from "../api";
import { postSlice } from "../redux/postSlice";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";

const Search = () => {
  const { text } = useParams(); // the search word from the url
  const posts = useSelector((state) => state.posts.items);
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/search?q=${encodeURIComponent(text)}`, config())
      .then((res) => {
        setUsers(res.data.data.users);
        dispatch(postSlice.actions.setPosts(res.data.data.posts));
      })
      .catch((err) => handleError(err));
  }, [text, dispatch]);

  return (
    <div>
      <h4>Results for "{text}"</h4>

      <h5 className="mt-3">Users</h5>
      {users.map((user) => (
        <Link
          key={user._id}
          to={`/profile/${user._id}`}
          className="card p-2 mb-2"
        >
          <div className="d-flex align-items-center gap-2">
            <Avatar user={user} />
            <div>
              <b>{user.name}</b>
              <div className="small-text">@{user.username}</div>
            </div>
          </div>
        </Link>
      ))}
      {users.length === 0 && <p>No users found.</p>}

      <h5 className="mt-3">Posts</h5>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
      {posts.length === 0 && <p>No posts found.</p>}
    </div>
  );
};

export default Search;
