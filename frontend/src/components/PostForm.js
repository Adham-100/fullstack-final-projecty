import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { API, config, getMessage } from "../api";
import { postSlice } from "../redux/postSlice";

// The form that creates a new post
const PostForm = () => {
  const [post, setPost] = useState({ text: "", tags: "" });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  // the file input can't be controlled by value like the others,
  // so I change its key after submit to make it empty again
  const [fileKey, setFileKey] = useState(0);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    // JSON can't send files, so I use FormData.
    // Multer in the backend reads this type (multipart/form-data)
    const data = new FormData();
    data.append("text", post.text);
    data.append("tags", post.tags);
    if (image) {
      data.append("image", image); // same name as upload.single("image")
    }

    axios
      .post(`${API}/posts`, data, config())
      .then((res) => {
        dispatch(postSlice.actions.addPost(res.data.data.post));
        // make the form empty
        setPost({ text: "", tags: "" });
        setImage(null);
        setFileKey(fileKey + 1);
        setError("");
      })
      .catch((err) => setError(getMessage(err)));
  };

  return (
    <form className="card p-3 mb-3" onSubmit={handleSubmit}>
      <textarea
        className="form-control mb-2"
        rows="3"
        placeholder="What's on your mind?"
        value={post.text}
        onChange={(e) => setPost({ ...post, text: e.target.value })}
        required
      />
      <div className="row g-2">
        <div className="col-12 col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Tags with spaces: react node"
            value={post.tags}
            onChange={(e) => setPost({ ...post, tags: e.target.value })}
          />
        </div>
        <div className="col-12 col-md-5">
          <input
            key={fileKey}
            type="file"
            className="form-control"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>
        <div className="col-12 col-md-2">
          <button className="btn btn-primary w-100" type="submit">
            Post
          </button>
        </div>
      </div>
      {error && <p className="text-danger mt-2 mb-0">{error}</p>}
    </form>
  );
};

export default PostForm;
