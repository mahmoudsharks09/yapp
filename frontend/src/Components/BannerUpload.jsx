import { TbCamera, TbTrash } from "react-icons/tb";
import { IMAGE_TYPES } from "../api/api";
import useImageUpload from "../utils/useImageUpload";
import Cover from "./Cover";

// My banner with buttons to change it or go back to the blur. Choosing an image uploads it directly
const BannerUpload = ({ user, onSaved }) => {
  const { loading, error, handleChange, removeBanner } = useImageUpload("banner", user, onSaved);

  return (
    <Cover user={user}>
      <div className="banner-upload">
        <div className="d-flex gap-2">
          {user.banner && (
            <button
              type="button"
              title="Remove banner"
              aria-label="Remove banner"
              disabled={loading}
              onClick={removeBanner}
            >
              <TbTrash />
            </button>
          )}
          {/* The label opens the hidden file input */}
          <label>
            <TbCamera /> {loading ? "Saving..." : "Change banner"}
            <input
              type="file"
              className="visually-hidden"
              accept={IMAGE_TYPES}
              disabled={loading}
              onChange={handleChange}
            />
          </label>
        </div>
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
