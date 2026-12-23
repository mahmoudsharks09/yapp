import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api, { getErrorMessage } from "../api/api";
import { postsSlice } from "../Redux/postsSlice";
import { TbMessages } from "react-icons/tb";
import Empty from "./Empty";
import Loading from "./Loading";
import PostCard from "./PostCard";

// All the posts, or the posts of one user if userId is sent
const PostsList = ({ userId, onDeleted }) => {
  const posts = useSelector((state) => state.posts.items);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true; // becomes false if the user leaves before the response
    api
      .get("/posts", { params: { page, user: userId } })
      .then((res) => {
        if (!active) return;
        const { posts, pages } = res.data.data;
        const { setPosts, addMorePosts } = postsSlice.actions;
        dispatch(page === 1 ? setPosts(posts) : addMorePosts(posts));
        setPages(pages);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(getErrorMessage(err));
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, userId, dispatch]);

  if (loading) return <Loading />;
  if (error) return <p className="text-danger text-center">{error}</p>;

  return (
    <>
      {posts.length === 0 && (
        <Empty icon={TbMessages} text="No posts yet. New posts will show up here." />
      )}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} onDeleted={onDeleted} />
      ))}
      {page < pages && (
        <button className="btn btn-soft w-100" onClick={() => setPage(page + 1)}>
          Load more
        </button>
      )}
    </>
  );
};

export default PostsList;
