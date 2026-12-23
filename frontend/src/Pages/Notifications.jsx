import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  TbAt,
  TbBell,
  TbHeartFilled,
  TbMessageCircleFilled,
  TbSend,
  TbUserPlus,
} from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import { notificationsSlice } from "../Redux/notificationsSlice";
import Avatar from "../Components/Avatar";
import Empty from "../Components/Empty";
import timeAgo from "../utils/timeAgo";

const ICONS = {
  like: <TbHeartFilled />,
  comment: <TbMessageCircleFilled />,
  message: <TbSend />,
  mention: <TbAt />,
  follow: <TbUserPlus />,
};

const TEXTS = {
  like: "liked your post",
  comment: "commented on your post",
  message: "sent you a message",
  mention: "mentioned you",
  follow: "started following you",
};

const getLink = (item) => {
  if (item.type === "message") return `/messages/${item.conversation}`;
  if (item.type === "follow") return `/profile/${item.sender._id}`;
  return `/posts/${item.post}`;
};

// The list itself is loaded by SideMenu every 10 seconds
const Notifications = () => {
  const { items, unreadCount } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  const [savingId, setSavingId] = useState(""); // the notification whose follow request is running
  const [error, setError] = useState("");

  const handleOpen = (id) => {
    dispatch(notificationsSlice.actions.markAsRead(id));
    api.put(`/notifications/${id}/read`).catch((err) => console.log(err));
  };

  const handleFollowBack = (item) => {
    setSavingId(item._id);
    setError("");
    api
      .put(`/users/${item.sender._id}/follow`, { follow: true })
      .then(() => {
        dispatch(notificationsSlice.actions.setFollowing(item.sender._id));
        handleOpen(item._id);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setSavingId(""));
  };

  const handleReadAll = () => {
    dispatch(notificationsSlice.actions.markAllAsRead());
    api.put("/notifications/read").catch((err) => console.log(err));
  };

  return (
    <>
      <div className="d-flex align-items-center mb-3">
        <h1 className="page-title me-auto mb-0">Notifications</h1>
        {unreadCount > 0 && (
          <button className="btn btn-soft" onClick={handleReadAll}>
            Mark all as read
          </button>
        )}
      </div>
      {error && (
        <p className="text-danger" role="alert">
          {error}
        </p>
      )}
      {items.length === 0 && (
        <Empty
          icon={TbBell}
          text="No notifications yet. Likes, comments, mentions, follows and messages will show up here."
        />
      )}
      {items.length > 0 && (
        <div className="card p-2">
          {items.map((item) => (
            <div key={item._id} className="list-row">
              <Link
                to={getLink(item)}
                className="notification-link"
                onClick={() => handleOpen(item._id)}
              >
                <div className={`notification-avatar ${item.type}`}>
                  <Avatar user={item.sender} size={48} />
                  <span>{ICONS[item.type]}</span>
                </div>
                <div>
                  <span className="fw-semibold">{item.sender.name}</span> {TEXTS[item.type]}
                  <div className="small text-secondary">{timeAgo(item.createdAt)}</div>
                </div>
              </Link>
              {/* The button is outside the link, so pressing it doesn't open the profile */}
              {item.type === "follow" &&
                (item.isFollowing ? (
                  <span className="small text-secondary flex-shrink-0">Following</span>
                ) : (
                  <button
                    className="btn btn-primary follow-back"
                    disabled={savingId === item._id}
                    aria-label={`Follow ${item.sender.name} back`}
                    onClick={() => handleFollowBack(item)}
                  >
                    Follow back
                  </button>
                ))}
              {!item.isRead && <span className="dot" role="img" aria-label="New"></span>}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Notifications;
