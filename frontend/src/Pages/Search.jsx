import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api, { getErrorMessage } from "../api/api";
import { postsSlice } from "../Redux/postsSlice";
import Avatar from "../Components/Avatar";
import Loading from "../Components/Loading";
import PostCard from "../Components/PostCard";

const Search = () => {
  const { word } = useParams();
  const posts = useSelector((state) => state.posts.items);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/search", { params: { q: word } })
      .then((res) => {
        if (!active) return;
        setUsers(res.data.data.users);
        dispatch(postsSlice.actions.setPosts(res.data.data.posts));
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
  }, [word, dispatch]);

  if (loading) return <Loading />;
  if (error) return <p className="text-danger text-center">{error}</p>;

  return (
    <>
      <h1 className="page-title">Results for "{word}"</h1>
      <h2 className="section-title">People</h2>
      {users.length === 0 && <p className="text-secondary">No people found</p>}
      {users.length > 0 && (
        <div className="card p-2">
          {users.map((user) => (
            <Link key={user._id} to={`/profile/${user._id}`} className="list-row">
              <Avatar user={user} />
              <div>
                <div className="fw-semibold">{user.name}</div>
                <div className="small text-secondary">@{user.username}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
      <h2 className="section-title">Posts</h2>
      {posts.length === 0 && <p className="text-secondary">No posts found</p>}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </>
  );
};

export default Search;
