import { useState } from "react";
import { useDispatch } from "react-redux";
import api, { getErrorMessage } from "../api/api";
import { authSlice } from "../Redux/authSlice";

const EditProfile = ({ user, onSaved, onCancel }) => {
  const [form, setForm] = useState({ name: user.name, bio: user.bio });
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .put("/users/me", form)
      .then((res) => {
        dispatch(authSlice.actions.updateUser(res.data.data.user));
        onSaved(res.data.data.user);
      })
      .catch((err) => setError(getErrorMessage(err)));
  };

  return (
    <form className="mt-3" onSubmit={handleSubmit}>
      <label className="form-label w-100">
        Name
        <input
          type="text"
          className="form-control"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </label>
      <label className="form-label w-100">
        Bio
        <textarea
          className="form-control"
          dir="auto"
          maxLength="200"
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
      </label>
      {error && <p className="text-danger">{error}</p>}
      <button className="btn btn-primary me-2">Save</button>
      <button type="button" className="btn btn-soft" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
};

export default EditProfile;
