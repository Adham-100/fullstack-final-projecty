import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { API, config, handleError } from "../api";
import { postSlice } from "../redux/postSlice";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";

const Home = () => {
  const posts = useSelector((state) => state.posts.items);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // runs one time when the page opens: get the first 5 posts
  useEffect(() => {
    dispatch(postSlice.actions.setPosts([])); // clear the posts of the old page
    axios
      .get(`${API}/posts?page=1&limit=5`, config())
      .then((res) => {
        dispatch(postSlice.actions.setPosts(res.data.data.posts));
        setTotalPages(res.data.data.totalPages);
      })
      .catch((err) => handleError(err));
  }, [dispatch]);

  // Pagination: get the next page and add it under the old posts
  const loadMore = () => {
    axios
      .get(`${API}/posts?page=${page + 1}&limit=5`, config())
      .then((res) => {
        dispatch(postSlice.actions.addPosts(res.data.data.posts));
        setTotalPages(res.data.data.totalPages);
        setPage(page + 1);
      })
      .catch((err) => handleError(err));
  };

  return (
    <div>
      <PostForm />
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
      {posts.length === 0 && <p>No posts yet. Write the first one!</p>}
      {page < totalPages && (
        <button className="btn btn-outline-primary w-100" onClick={loadMore}>
          Load more
        </button>
      )}
    </div>
  );
};

export default Home;
