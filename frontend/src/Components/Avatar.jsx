import { API_HOST } from "../api/api";

const COLORS = ["#ffc42e", "#ff9d8a", "#8fd9b6", "#93c5fd", "#d3b4f5"];

// The user's picture, or the first letter of the name on a color
const Avatar = ({ user, size = 44 }) => {
  const style = { width: size, height: size, fontSize: size / 2.4 };

  if (user.avatar) {
    return <img className="avatar" style={style} src={API_HOST + user.avatar} alt={user.name} />;
  }

  // The same user always gets the same color
  const lastLetter = user._id.charCodeAt(user._id.length - 1);
  style.backgroundColor = COLORS[lastLetter % COLORS.length];

  return (
    <span className="avatar" style={style} aria-hidden="true">
      {user.name[0].toUpperCase()}
    </span>
  );
};

export default Avatar;
