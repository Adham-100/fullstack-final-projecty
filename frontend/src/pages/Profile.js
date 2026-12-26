import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API, config, handleError, getMessage } from "../api";
import { authSlice } from "../redux/authSlice";
import { postSlice } from "../redux/postSlice";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";

const Profile = () => {
  const { id } = useParams(); // the user id from the url /profile/:id
  const me = useSelector((state) => state.auth.user);
  const posts = useSelector((state) => state.posts.items);
  const dispatch = useDispatch();

  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", bio: "" });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const isMine = id === me._id; // is this my profile?

  // [id] = run again if I move from a profile to another profile
  useEffect(() => {
    dispatch(postSlice.actions.setPosts([]));
    setProfile(null);
    setEditing(false);
    setError("");

    axios
      .get(`${API}/users/${id}`, config())
      .then((res) => {
        const user = res.data.data.user;
        setProfile(user);
        setForm({ name: user.name, bio: user.bio });
      })
      .catch((err) => {
        setError("This user was not found");
        handleError(err);
      });

    axios
      .get(`${API}/posts?userId=${id}&limit=50`, config())
      .then((res) => dispatch(postSlice.actions.setPosts(res.data.data.posts)))
      .catch((err) => handleError(err));
  }, [id, dispatch]);

  const handleEdit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("bio", form.bio);
    if (image) {
      data.append("image", image);
    }

    axios
      .put(`${API}/users/profile`, data, config())
      .then((res) => {
        setProfile(res.data.data.user);
        // update the name and the picture in the sidebar too
        dispatch(authSlice.actions.updateUser(res.data.data.user));
        setEditing(false);
        setError("");
      })
      .catch((err) => setError(getMessage(err)));
  };

  // open the chat with this user
  const handleMessage = () => {
    axios
      .post(`${API}/messages/start/${id}`, {}, config())
      .then((res) => {
        window.location.href = `/messages/${res.data.data.conversationId}`;
      })
      .catch((err) => handleError(err));
  };

  // the data didn't come yet
  if (!profile) {
    return <p>{error ? error : "Loading..."}</p>;
  }

  return (
    <div>
      <div className="card p-3 mb-3">
        <div className="d-flex align-items-center gap-3">
          <Avatar user={profile} />
          <div className="me-auto">
            <h4 className="mb-0">{profile.name}</h4>
            <div className="small-text">@{profile.username}</div>
          </div>
          {/* my profile -> Edit button, other profiles -> Message button */}
          {isMine ? (
            <button
              className="btn btn-outline-primary"
              onClick={() => setEditing(!editing)}
            >
              {editing ? "Cancel" : "Edit profile"}
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleMessage}>
              Message
            </button>
          )}
        </div>
        {profile.bio && <p className="mt-3 mb-0">{profile.bio}</p>}

        {editing && (
          <form className="mt-3" onSubmit={handleEdit}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              className="form-control mb-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              className="form-control mb-2"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
            <label htmlFor="image">Profile picture</label>
            <input
              id="image"
              type="file"
              className="form-control mb-2"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
            {error && <p className="text-danger">{error}</p>}
            <button className="btn btn-primary" type="submit">
              Save
            </button>
          </form>
        )}
      </div>

      <h5>Posts</h5>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
      {posts.length === 0 && <p>No posts yet.</p>}
    </div>
  );
};

export default Profile;
