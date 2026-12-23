import { TbCamera } from "react-icons/tb";
import { IMAGE_TYPES } from "../api/api";
import useImageUpload from "../utils/useImageUpload";
import Cover from "./Cover";

// My banner with a button to change it. Choosing an image uploads it directly
const BannerUpload = ({ user, onSaved }) => {
  const { loading, error, handleChange } = useImageUpload("banner", user, onSaved);

  return (
    <Cover user={user}>
      <div className="banner-upload">
        {/* The label opens the hidden file input */}
        <label>
          <TbCamera /> {loading ? "Uploading..." : "Change banner"}
          <input
            type="file"
            className="visually-hidden"
            accept={IMAGE_TYPES}
            disabled={loading}
            onChange={handleChange}
          />
        </label>
        {error && (
          <p className="text-danger" role="alert">
            {error}
          </p>
        )}
      </div>
    </Cover>
  );
};

export default BannerUpload;
