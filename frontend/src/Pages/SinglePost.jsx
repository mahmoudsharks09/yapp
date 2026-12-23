import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api, { getErrorMessage } from "../api/api";
import { postsSlice } from "../Redux/postsSlice";
import Loading from "../Components/Loading";
import PostCard from "../Components/PostCard";

const SinglePost = () => {
  const { id } = useParams();
  const post = useSelector((state) => state.posts.items.find((item) => item._id === id));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get(`/posts/${id}`)
      .then((res) => dispatch(postsSlice.actions.setPosts([res.data.data.post])))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id, dispatch]);

  if (loading) return <Loading />;
  if (error) return <p className="text-danger text-center">{error}</p>;
  if (!post) return <p className="empty">This post was deleted</p>;

  return <PostCard key={id} post={post} openComments />;
};

export default SinglePost;
