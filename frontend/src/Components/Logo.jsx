// The Yapp logo: a speech bubble with a smiling face. The colors are in index.css
const Logo = () => {
  return (
    <span className="logo">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path
          className="logo-bubble"
          d="M50 6a44 44 0 0 1 0 88H12a6 6 0 0 1-6-6V50A44 44 0 0 1 50 6z"
        />
        <path
          className="logo-face"
          d="M29 52a3 3 0 0 0-3 3 24 24 0 0 0 48 0 3 3 0 0 0-3-3zM35 28a6 6 0 0 0 0 12 6 6 0 0 0 0-12zM65 28a6 6 0 0 0 0 12 6 6 0 0 0 0-12z"
        />
      </svg>
      <span className="logo-name">Yapp</span>
    </span>
  );
};

export default Logo;
