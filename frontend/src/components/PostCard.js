import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API, SERVER, config, handleError } from "../api";
import { postSlice } from "../redux/postSlice";
import Avatar from "./Avatar";
import Comments from "./Comments";

// One post. I use this component in Home, Profile, Search and SinglePost
const PostCard = (props) => {
  const { post } = props;
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  // the comments are closed at the beginning, except in the single post page
  const [showComments, setShowComments] = useState(props.openComments || false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    text: post.text,
    tags: post.tags.join(" "), // ["a", "b"] -> "a b"
  });

  const isLiked = post.likes.includes(user._id);
  const isMine = post.user && post.user._id === user._id;

  // Optimistic UI update:
  // change the UI first, then send the request.
  // If the request failed, toggle again to return to the old state.
  const handleLike = () => {
    const data = { postId: post._id, userId: user._id };
    dispatch(postSlice.actions.toggleLike(data));

    axios.put(`${API}/posts/${post._id}/like`, {}, config()).catch((err) => {
      dispatch(postSlice.actions.toggleLike(data));
      handleError(err);
    });
  };

  const handleDelete = () => {
    axios
      .delete(`${API}/posts/${post._id}`, config())
      .then(() => dispatch(postSlice.actions.removePost(post._id)))
      .catch((err) => handleError(err));
  };

  const handleEdit = (e) => {
    e.preventDefault();
    axios
      .put(`${API}/posts/${post._id}`, form, config())
      .then((res) => {
        dispatch(postSlice.actions.updatePost(res.data.data.post));
        setEditing(false);
      })
      .catch((err) => handleError(err));
  };

  return (
    <div className="card p-3 mb-3">
      <div className="d-flex align-items-center gap-2 mb-2">
        <Avatar user={post.user} />
        <div className="me-auto">
          {post.user && (
            <Link to={`/profile/${post.user._id}`}>
              <b>{post.user.name}</b>
            </Link>
          )}
          <div className="small-text">
            {new Date(post.createdAt).toLocaleString()}
          </div>
        </div>

        {/* only the owner of the post can see these buttons */}
        {isMine && (
          <div className="d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setEditing(!editing)}
            >
              {editing ? "Cancel" : "Edit"}
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* ternary operator: the edit form or the normal post */}
      {editing ? (
        <form onSubmit={handleEdit}>
          <textarea
            className="form-control mb-2"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            required
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Tags"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
          <button className="btn btn-primary btn-sm" type="submit">
            Save
          </button>
        </form>
      ) : (
        <div>
          <p className="post-text mb-2">{post.text}</p>
          {post.tags.map((tag, index) => (
            <Link
              key={index}
              className="tag"
              to={`/search/${encodeURIComponent(tag)}`}
            >
              #{tag}
            </Link>
          ))}
          {post.image && (
            <img className="post-image" src={SERVER + post.image} alt="post" />
          )}
        </div>
      )}

      <div className="d-flex gap-2 mt-3">
        <button
          className={isLiked ? "btn btn-sm btn-primary" : "btn btn-sm btn-outline-primary"}
          onClick={handleLike}
        >
          {isLiked ? "Liked" : "Like"} ({post.likes.length})
        </button>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => setShowComments(!showComments)}
        >
          Comments ({post.commentsCount})
        </button>
      </div>

      {showComments && <Comments postId={post._id} />}
    </div>
  );
};

export default PostCard;
