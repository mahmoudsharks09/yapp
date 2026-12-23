import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import api, { getErrorMessage } from "../api/api";
import Avatar from "../Components/Avatar";
import AvatarUpload from "../Components/AvatarUpload";
import BannerUpload from "../Components/BannerUpload";
import Cover from "../Components/Cover";
import Loading from "../Components/Loading";
import EditProfile from "../Components/EditProfile";
import PostsList from "../Components/PostsList";

const Profile = () => {
  const { id } = useParams();
  const me = useSelector((state) => state.auth.user);
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isMe = id === me._id;

  useEffect(() => {
    setUser(null);
    setEditing(false);
    setError("");
    api
      .get(`/users/${id}`)
      .then((res) => setUser(res.data.data.user))
      .catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  const handleMessage = () => {
    api
      .post("/conversations", { userId: id })
      .then((res) => navigate(`/messages/${res.data.data.conversation._id}`))
      .catch((err) => setError(getErrorMessage(err)));
  };

  if (error) return <p className="text-danger text-center">{error}</p>;
  if (!user) return <Loading />;

  return (
    <>
      <div className="card mb-3">
        {isMe ? <BannerUpload user={user} onSaved={setUser} /> : <Cover user={user} />}
        <div className="card-body pt-0">
          <div className="profile-top">
            {isMe ? (
              <AvatarUpload user={user} onSaved={setUser} />
            ) : (
              <Avatar user={user} size={112} />
            )}
            {/* The owner can edit, the others can send a message */}
            {isMe ? (
              <button className="btn btn-soft" onClick={() => setEditing(!editing)}>
                Edit profile
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleMessage}>
                Message
              </button>
            )}
          </div>
          <h1 className="page-title fs-4 mb-0">{user.name}</h1>
          <div className="text-secondary">@{user.username}</div>
          {user.bio && (
            <p className="mb-0 mt-2" dir="auto">
              {user.bio}
            </p>
          )}
          {isMe && !user.avatar && (
            <p className="text-secondary mb-0 mt-2">Press the camera to add your picture.</p>
          )}
          {editing && (
            <EditProfile
              user={user}
              onCancel={() => setEditing(false)}
              onSaved={(newUser) => {
                setUser(newUser);
                setEditing(false);
              }}
            />
          )}
        </div>
      </div>
      {/* key: load the posts again for another profile, or when the name or picture changes */}
      <PostsList key={id + user.name + user.avatar} userId={id} />
    </>
  );
};

export default Profile;
