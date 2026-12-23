import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { TbLogout, TbSearch } from "react-icons/tb";
import { authSlice } from "../Redux/authSlice";
import { postsSlice } from "../Redux/postsSlice";
import { notificationsSlice } from "../Redux/notificationsSlice";
import Logo from "./Logo";
import ThemeButton from "./ThemeButton";

const Navbar = () => {
  const [word, setWord] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (word.trim()) {
      navigate(`/search/${encodeURIComponent(word.trim())}`);
    }
  };

  // Remove everything that belongs to this user
  const handleLogout = () => {
    dispatch(authSlice.actions.logout());
    dispatch(postsSlice.actions.setPosts([]));
    dispatch(notificationsSlice.actions.setNotifications({ notifications: [], unreadCount: 0 }));
  };

  return (
    <nav className="app-navbar sticky-top">
      <div className="container d-flex align-items-center gap-2">
        <Link to="/" className="me-md-4" aria-label="Yapp home">
          <Logo />
        </Link>
        <form className="search-box" onSubmit={handleSearch}>
          <TbSearch />
          <input
            type="search"
            className="form-control"
            placeholder="Search people, posts or tags"
            aria-label="Search"
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />
        </form>
        <div className="ms-auto">
          <ThemeButton />
        </div>
        <button className="btn btn-icon" aria-label="Logout" onClick={handleLogout}>
          <TbLogout />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
