import { useState } from "react";
import { useDispatch } from "react-redux";
import { TbCamera } from "react-icons/tb";
import api, { getErrorMessage, IMAGE_TYPES } from "../api/api";
import { authSlice } from "../Redux/authSlice";
import Avatar from "./Avatar";

// My picture with a camera button. Choosing an image uploads it directly
const AvatarUpload = ({ user, onSaved }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = ""; // so the same image can be chosen again

    const data = new FormData();
    data.append("name", user.name);
    data.append("bio", user.bio);
    data.append("avatar", file);

    setLoading(true);
    setError("");
    api
      .put("/users/me", data)
      .then((res) => {
        dispatch(authSlice.actions.updateUser(res.data.data.user));
        onSaved(res.data.data.user);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      {/* The label opens the hidden file input */}
      <label className={loading ? "avatar-upload loading" : "avatar-upload"}>
        <Avatar user={user} size={112} />
        <span className="avatar-camera">
          <TbCamera />
        </span>
        <input
          type="file"
          className="visually-hidden"
          accept={IMAGE_TYPES}
          aria-label="Change profile picture"
          disabled={loading}
          onChange={handleChange}
        />
      </label>
      {error && <p className="text-danger small mb-0">{error}</p>}
    </div>
  );
};

export default AvatarUpload;
