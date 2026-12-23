import { useState } from "react";
import { useDispatch } from "react-redux";
import api, { getErrorMessage } from "../api/api";
import { authSlice } from "../Redux/authSlice";

// Uploads a profile image as soon as it is chosen, or removes the banner.
// field: "avatar" or "banner"
const useImageUpload = (field, user, onSaved) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const save = (name, value) => {
    const data = new FormData();
    data.append("name", user.name);
    data.append("bio", user.bio);
    data.append(name, value);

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

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = ""; // so the same image can be chosen again
    save(field, file);
  };

  const removeBanner = () => {
    if (window.confirm("Remove your banner?")) save("removeBanner", true);
  };

  return { loading, error, handleChange, removeBanner };
};

export default useImageUpload;
