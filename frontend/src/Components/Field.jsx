import { useState } from "react";
import { TbEye, TbEyeOff } from "react-icons/tb";

// An input with a label and an icon. Password inputs also get a show/hide button.
// The other props (value, onChange, ...) go to the input
const Field = ({ label, hint, icon: Icon, name, type = "text", ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="mb-3">
      <label className="form-label mb-1" htmlFor={name}>
        {label}
      </label>
      <div className="field">
        <Icon />
        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          className="form-control"
          required
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="btn btn-icon"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow(!show)}
          >
            {show ? <TbEyeOff /> : <TbEye />}
          </button>
        )}
      </div>
      {hint && <div className="small text-secondary mt-1">{hint}</div>}
    </div>
  );
};

export default Field;
