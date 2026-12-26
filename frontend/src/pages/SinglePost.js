import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API, config, handleError } from "../api";
import { postSlice } from "../redux/postSlice";
import PostCard from "../components/PostCard";

// Opens one post, for example when I click on a notification
const SinglePost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const post = useSelector((state) =>
    state.posts.items.find((item) => item._id === id)
  );
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    axios
      .get(`${API}/posts/${id}`, config())
      .then((res) => {
        dispatch(postSlice.actions.setPosts([res.data.data.post]));
        // this text appears only if the owner deletes the post from this page
        setMessage("This post was deleted");
      })
      .catch((err) => {
        setMessage("This post was not found");
        handleError(err);
      });
  }, [id, dispatch]);

  return post ? <PostCard post={post} openComments={true} /> : <p>{message}</p>;
};

export default SinglePost;
