import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { TbHeart, TbHeartFilled, TbMessageCircle, TbPencil, TbTrash } from "react-icons/tb";
import api, { API_HOST, getErrorMessage } from "../api/api";
import { postsSlice } from "../Redux/postsSlice";
import timeAgo from "../utils/timeAgo";
import Avatar from "./Avatar";
import Comments from "./Comments";
import MentionInput from "./MentionInput";
import MentionText from "./MentionText";

const PostCard = ({ post, openComments = false, onDeleted }) => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [showComments, setShowComments] = useState(openComments);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ content: "", tags: "" });
  const [error, setError] = useState("");

  const isOwner = post.user._id === user._id;
  const isLiked = post.likes.includes(user._id);

  // Optimistic update: change the UI first, and undo it if the request fails
  const handleLike = () => {
    const like = postsSlice.actions.toggleLike({ postId: post._id, userId: user._id });
    dispatch(like);
    api.put(`/posts/${post._id}/like`).catch(() => dispatch(like));
  };

  const startEdit = () => {
    setForm({ content: post.content, tags: post.tags.join(", ") });
    setError("");
    setEditing(true);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    api
      .put(`/posts/${post._id}`, form)
      .then((res) => {
        dispatch(postsSlice.actions.updatePost(res.data.data.post));
        setEditing(false);
      })
      .catch((err) => setError(getErrorMessage(err)));
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this post?")) return;
    api
      .delete(`/posts/${post._id}`)
      .then(() => {
        dispatch(postsSlice.actions.deletePost(post._id));
        onDeleted?.();
      })
      .catch((err) => setError(getErrorMessage(err)));
  };

  return (
    <div className="card card-body mb-3">
      <div className="d-flex align-items-center gap-3 mb-3">
        <Avatar user={post.user} />
        <div className="me-auto">
          <Link to={`/profile/${post.user._id}`} className="fw-semibold text-body">
            {post.user.name}
          </Link>
          <div className="small text-secondary">
            @{post.user.username} ·{" "}
            <Link to={`/posts/${post._id}`} className="text-secondary">
              {timeAgo(post.createdAt)}
            </Link>
          </div>
        </div>
        {isOwner && !editing && (
          <div className="d-flex">
            <button className="btn btn-icon" aria-label="Edit post" onClick={startEdit}>
              <TbPencil />
            </button>
            <button className="btn btn-icon" aria-label="Delete post" onClick={handleDelete}>
              <TbTrash />
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleEdit} className="mb-2">
          <MentionInput
            className="form-control mb-2"
            rows="3"
            maxLength="1000"
            dir="auto"
            aria-label="Edit text"
            value={form.content}
            onChange={(content) => setForm({ ...form, content })}
            required
          />
          <input
            type="text"
            className="form-control mb-2"
            aria-label="Edit tags"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
          <button className="btn btn-primary me-2">Save</button>
          <button type="button" className="btn btn-soft" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <p className="post-text" dir="auto">
            <MentionText text={post.content} mentions={post.mentions} />
          </p>
          <div>
            {post.tags.map((tag, index) => (
              <Link key={index} to={`/search/${encodeURIComponent(tag)}`} className="tag">
                #{tag}
              </Link>
            ))}
          </div>
        </>
      )}

      {/* In the feed a long image is cropped, the post page shows all of it */}
      {post.image && (
        <Link to={`/posts/${post._id}`} className={openComments ? "post-photo full" : "post-photo"}>
          <img src={API_HOST + post.image} alt="Post" />
        </Link>
      )}
      {error && <p className="text-danger mt-2 mb-0">{error}</p>}

      <div className="d-flex gap-2 mt-3">
        <button
          className={isLiked ? "post-action liked" : "post-action"}
          aria-label="Like"
          aria-pressed={isLiked}
          onClick={handleLike}
        >
          {isLiked ? <TbHeartFilled /> : <TbHeart />} {post.likes.length}
        </button>
        <button
          className="post-action"
          aria-label="Comments"
          aria-expanded={showComments}
          onClick={() => setShowComments(!showComments)}
        >
          <TbMessageCircle /> {post.commentsCount}
        </button>
      </div>

      {showComments && <Comments postId={post._id} />}
    </div>
  );
};

export default PostCard;
