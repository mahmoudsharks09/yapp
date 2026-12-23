import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { TbAt, TbBell, TbHeartFilled, TbMessageCircleFilled, TbSend, TbUserPlus } from "react-icons/tb";
import api from "../api/api";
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

  const handleOpen = (id) => {
    dispatch(notificationsSlice.actions.markAsRead(id));
    api.put(`/notifications/${id}/read`).catch((err) => console.log(err));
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
      {items.length === 0 && (
        <Empty
          icon={TbBell}
          text="No notifications yet. Likes, comments, mentions, follows and messages will show up here."
        />
      )}
      {items.length > 0 && (
        <div className="card p-2">
          {items.map((item) => (
            <Link
              key={item._id}
              to={getLink(item)}
              className="list-row"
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
              {!item.isRead && <span className="dot" role="img" aria-label="New"></span>}
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default Notifications;
