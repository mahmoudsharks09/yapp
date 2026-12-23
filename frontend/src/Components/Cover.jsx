import { API_HOST } from "../api/api";

// The banner behind the picture. Without an image it is a soft blur (see .cover in index.css)
const Cover = ({ user, children }) => (
  <div className="cover">
    {user.banner && <img src={API_HOST + user.banner} alt="" />}
    {children}
  </div>
);

export default Cover;
