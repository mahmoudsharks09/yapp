import { useDispatch, useSelector } from "react-redux";
import { TbMoon, TbSun } from "react-icons/tb";
import { themeSlice } from "../Redux/themeSlice";

const ThemeButton = () => {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <button
      className="btn btn-icon"
      aria-label="Change theme"
      onClick={() => dispatch(themeSlice.actions.toggleTheme())}
    >
      {theme === "light" ? <TbMoon /> : <TbSun />}
    </button>
  );
};

export default ThemeButton;
