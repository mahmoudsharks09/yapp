import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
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
  const [stats, setStats] = useState(null);
  const [saving, setSaving] = useState(false); // the follow request is running
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isMe = id === me._id;

  useEffect(() => {
    setUser(null);
    setEditing(false);
    setError("");
    let active = true;
    api
      .get(`/users/${id}`)
      .then((res) => {
        if (!active) return;
        setStats(res.data.data.stats);
        setUser(res.data.data.user);
      })
      .catch((err) => active && setError(getErrorMessage(err)));
    return () => {
      active = false;
    };
  }, [id]);

  const handleFollow = () => {
    setSaving(true);
    api
      .put(`/users/${id}/follow`)
      .then((res) => setStats((old) => ({ ...old, ...res.data.data })))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setSaving(false));
  };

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
            {/* The owner can edit, the others can follow and send a message */}
            {isMe ? (
              <button className="btn btn-soft" onClick={() => setEditing(!editing)}>
                Edit profile
              </button>
            ) : (
              <div className="d-flex gap-2">
                <button
                  className={stats.isFollowing ? "btn btn-soft" : "btn btn-primary"}
                  disabled={saving}
                  onClick={handleFollow}
                >
                  {stats.isFollowing ? "Unfollow" : "Follow"}
                </button>
                <button className="btn btn-soft" onClick={handleMessage}>
                  Message
                </button>
              </div>
            )}
          </div>
          <h1 className="page-title fs-4 mb-0">{user.name}</h1>
          <div className="text-secondary">@{user.username}</div>
          {user.bio && (
            <p className="mb-0 mt-2" dir="auto">
              {user.bio}
            </p>
          )}
          <div className="profile-stats">
            <span>
              <strong>{stats.posts}</strong> {stats.posts === 1 ? "Post" : "Posts"}
            </span>
            <Link to={`/profile/${id}/followers`}>
              <strong>{stats.followers}</strong> {stats.followers === 1 ? "Follower" : "Followers"}
            </Link>
            <Link to={`/profile/${id}/following`}>
              <strong>{stats.following}</strong> Following
            </Link>
          </div>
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
      <PostsList
        key={id + user.name + user.avatar}
        userId={id}
        onDeleted={() => setStats((old) => ({ ...old, posts: old.posts - 1 }))}
      />
    </>
  );
};

export default Profile;
