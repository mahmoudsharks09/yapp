import { useEffect } from "react";
import { TbCircleCheckFilled } from "react-icons/tb";

// A small message at the top of the page. It closes itself after 3 seconds
const Toast = ({ text, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="app-toast" role="status">
      <TbCircleCheckFilled />
      {text}
    </div>
  );
};

export default Toast;
