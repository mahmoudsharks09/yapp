import { TbCamera } from "react-icons/tb";
import { IMAGE_TYPES } from "../api/api";
import useImageUpload from "../utils/useImageUpload";
import Avatar from "./Avatar";

// My picture with a camera button. Choosing an image uploads it directly
const AvatarUpload = ({ user, onSaved }) => {
  const { loading, error, handleChange } = useImageUpload("avatar", user, onSaved);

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
