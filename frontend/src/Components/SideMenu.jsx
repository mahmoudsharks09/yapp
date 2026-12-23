import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { TbBell, TbHome, TbMessageCircle } from "react-icons/tb";
import api from "../api/api";
import { notificationsSlice } from "../Redux/notificationsSlice";
import Avatar from "./Avatar";
import Cover from "./Cover";
import { Crew } from "./Doodles";

const SideMenu = () => {
  const user = useSelector((state) => state.auth.user);
  const unreadCount = useSelector((state) => state.notifications.unreadCount);
  const dispatch = useDispatch();

  // Ask for new notifications every 10 seconds (real-time simulation)
  useEffect(() => {
    const getNotifications = () => {
      api
        .get("/notifications")
        .then((res) => dispatch(notificationsSlice.actions.setNotifications(res.data.data)))
        .catch((err) => console.log(err));
    };

    getNotifications();
    const timer = setInterval(getNotifications, 10000);
    return () => clearInterval(timer);
  }, [dispatch]);

  return (
    <div className="sidebar">
      <Link to={`/profile/${user._id}`} className="card my-card">
        <Cover user={user} />
        <Avatar user={user} size={64} />
        <div className="fw-bold text-truncate">{user.name}</div>
        <div className="small text-secondary text-truncate">@{user.username}</div>
      </Link>

      <nav className="side-menu">
        <NavLink to="/" aria-label="Home">
          <TbHome /> <span className="label">Home</span>
        </NavLink>
        <NavLink to={`/profile/${user._id}`} aria-label="Profile">
          <Avatar user={user} size={26} /> <span className="label">Profile</span>
        </NavLink>
        <NavLink to="/messages" aria-label="Messages">
          <TbMessageCircle /> <span className="label">Messages</span>
        </NavLink>
        <NavLink to="/notifications" aria-label="Notifications">
          <TbBell /> <span className="label">Notifications</span>
          {unreadCount > 0 && <span className="count">{unreadCount}</span>}
        </NavLink>
      </nav>
      <Crew />
    </div>
  );
};

export default SideMenu;
