import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { API, config, handleError } from "../api";
import { postSlice } from "../redux/postSlice";
import Avatar from "./Avatar";

// The comments of one post. The post id comes from the parent as a prop.
const Comments = (props) => {
  const { postId } = props;
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get(`${API}/posts/${postId}/comments`, config())
      .then((res) => setComments(res.data.data.comments))
      .catch((err) => handleError(err));
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/posts/${postId}/comments`, { text: text }, config())
      .then((res) => {
        // add the new comment to the old comments (spread operator)
        setComments([...comments, res.data.data.comment]);
        dispatch(postSlice.actions.commentAdded(postId));
        setText("");
      })
      .catch((err) => handleError(err));
  };

  return (
    <div className="mt-3">
      {comments.map((comment) => (
        <div className="d-flex gap-2 mb-2" key={comment._id}>
          <Avatar user={comment.user} />
          <div className="comment">
            {comment.user && (
              <Link to={`/profile/${comment.user._id}`}>
                <b>{comment.user.name}</b>
              </Link>
            )}
            <div>{comment.text}</div>
          </div>
        </div>
      ))}

      <form className="d-flex gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control"
          placeholder="Write a comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <button className="btn btn-primary" type="submit">
          Send
        </button>
      </form>
    </div>
  );
};

export default Comments;
