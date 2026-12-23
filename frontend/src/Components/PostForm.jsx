import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TbHash, TbPhoto, TbX } from "react-icons/tb";
import api, { getErrorMessage, IMAGE_TYPES } from "../api/api";
import { postsSlice } from "../Redux/postsSlice";
import Avatar from "./Avatar";
import MentionInput from "./MentionInput";
import Toast from "./Toast";

const PostForm = () => {
  const [post, setPost] = useState({ content: "", tags: "" });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [showTags, setShowTags] = useState(false);
  const [posted, setPosted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  // useCallback keeps the same function, so typing does not restart the toast timer
  const closeToast = useCallback(() => setPosted(false), []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    e.target.value = ""; // so the same image can be chosen again
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPosted(false);

    // FormData because the post may have a file
    const data = new FormData();
    data.append("content", post.content);
    data.append("tags", post.tags);
    if (image) data.append("image", image);

    api
      .post("/posts", data)
      .then((res) => {
        dispatch(postsSlice.actions.addPost(res.data.data.post));
        setPost({ content: "", tags: "" });
        setImage(null);
        setShowTags(false);
        setPosted(true);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  return (
    <form className="card card-body post-form mb-3" onSubmit={handleSubmit}>
      {posted && <Toast text="Your post is live!" onClose={closeToast} />}
      <Avatar user={user} size={48} />
      <div className="post-fields">
        <MentionInput
          className="form-control post-input"
          rows="1"
          maxLength="1000"
          dir="auto"
          placeholder="Type something new here..."
          aria-label="Post text"
          value={post.content}
          onChange={(content) => setPost({ ...post, content })}
          required
        />

        {image && (
          <div className="position-relative">
            <img className="post-image" src={preview} alt="Preview" />
            <button
              type="button"
              className="btn btn-soft btn-icon position-absolute top-0 end-0 m-2"
              aria-label="Remove image"
              onClick={() => setImage(null)}
            >
              <TbX />
            </button>
          </div>
        )}

        {/* Tags are optional, so they are hidden until the # button is pressed */}
        {showTags && (
          <input
            type="text"
            className="form-control"
            dir="auto"
            placeholder="Tags, with a comma between them"
            aria-label="Tags"
            value={post.tags}
            onChange={(e) => setPost({ ...post, tags: e.target.value })}
          />
        )}

        <div className="d-flex align-items-center gap-2">
          {/* The label opens the hidden file input */}
          <label className="btn btn-icon" title="Add a photo">
            <TbPhoto />
            <input
              type="file"
              className="visually-hidden"
              accept={IMAGE_TYPES}
              aria-label="Image"
              onChange={handleImage}
            />
          </label>
          <button
            type="button"
            className="btn btn-icon"
            title="Add tags"
            aria-label="Add tags"
            aria-expanded={showTags}
            onClick={() => setShowTags(!showTags)}
          >
            <TbHash />
          </button>
          <button className="btn btn-primary ms-auto" disabled={loading}>
            {loading ? "Posting..." : "Post"}
          </button>
        </div>
        {error && <p className="text-danger mb-0">{error}</p>}
      </div>
    </form>
  );
};

export default PostForm;
