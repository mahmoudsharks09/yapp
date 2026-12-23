import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import ProtectedLayout from "./Components/ProtectedLayout";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";
import Follows from "./Pages/Follows";
import SinglePost from "./Pages/SinglePost";
import Search from "./Pages/Search";
import Messages from "./Pages/Messages";
import Notifications from "./Pages/Notifications";
import PageNotFound from "./Pages/PageNotFound";

function App() {
  const theme = useSelector((state) => state.theme.mode);

  // Bootstrap reads this attribute to switch its colors
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Pages that need login */}
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/profile/:id/followers" element={<Follows type="followers" />} />
        <Route path="/profile/:id/following" element={<Follows type="following" />} />
        <Route path="/posts/:id" element={<SinglePost />} />
        <Route path="/search/:word" element={<Search />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/messages/:id" element={<Messages />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
