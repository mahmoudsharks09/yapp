import { useState } from "react";
import { TbHeartFilled } from "react-icons/tb";
import Logo from "./Logo";
import Mascot from "./Mascot";
import ThemeButton from "./ThemeButton";

// The yellow side with the mascot + the form. Used by Login and Register
const AuthLayout = ({ title, text, children }) => {
  const [mood, setMood] = useState("happy");
  const [typed, setTyped] = useState(0);

  // These events come from the inputs inside the form
  const handleFocus = (e) => {
    if (e.target.tagName !== "INPUT") return;
    setTyped(e.target.value.length);
    setMood(e.target.name === "password" ? "hide" : "look");
  };

  return (
    <div className="auth">
      <div className="auth-side">
        <Logo />
        <div className="auth-scene" aria-hidden="true">
          <Mascot mood={mood} typed={typed} />
          <div className="bubble one">إيه الأخبار؟</div>
          <div className="bubble two">Just posted a photo</div>
          <div className="bubble three">شفتها، حلوة جدًا</div>
          <div className="bubble heart">
            <TbHeartFilled />
          </div>
        </div>
        <h2>Say it, share it, talk about it.</h2>
      </div>

      <div className="auth-main">
        <div className="auth-theme">
          <ThemeButton />
        </div>
        <div
          className="auth-form"
          onFocus={handleFocus}
          onBlur={() => setMood("happy")}
          onInput={(e) => setTyped(e.target.value.length)}
        >
          <h1 className="auth-title">{title}</h1>
          <p className="text-secondary mb-4">{text}</p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
