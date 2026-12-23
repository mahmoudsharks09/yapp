import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { TbSend } from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import { postsSlice } from "../Redux/postsSlice";
import Avatar from "./Avatar";
import MentionInput from "./MentionInput";
import MentionText from "./MentionText";

const Comments = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    api
      .get(`/posts/${postId}/comments`)
      .then((res) => setComments(res.data.data.comments))
      .catch((err) => setError(getErrorMessage(err)));
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    api
      .post(`/posts/${postId}/comments`, { text })
      .then((res) => {
        setComments([...comments, res.data.data.comment]);
        setText("");
        dispatch(postsSlice.actions.increaseComments(postId));
      })
      .catch((err) => setError(getErrorMessage(err)));
  };

  return (
    <div className="mt-3">
      {comments.map((comment) => (
        <div key={comment._id} className="d-flex gap-2 mb-2">
          <Avatar user={comment.user} size={34} />
          <div className="bubble receiver mb-0">
            <Link to={`/profile/${comment.user._id}`} className="fw-semibold text-body small">
              {comment.user.name}
            </Link>
            <div dir="auto">
              <MentionText text={comment.text} mentions={comment.mentions} />
            </div>
          </div>
        </div>
      ))}
      <form className="d-flex gap-2" onSubmit={handleSubmit}>
        <MentionInput
          as="input"
          above
          type="text"
          className="form-control"
          dir="auto"
          placeholder="Write a comment, @ to mention"
          aria-label="Comment"
          maxLength="500"
          value={text}
          onChange={setText}
          required
        />
        <button className="btn btn-primary" aria-label="Send comment">
          <TbSend size={20} />
        </button>
      </form>
      {error && <p className="text-danger mt-2 mb-0">{error}</p>}
    </div>
  );
};

export default Comments;
