// The big Yapp face on the login page.
// mood: "happy", "look" (follows the typing) or "hide" (closes the eyes for the password)
// typed: how many letters are in the input, it moves the eyes to the right
const Mascot = ({ mood, typed }) => {
  const x = mood === "look" ? -5 + Math.min(typed, 24) * 0.45 : 0;
  const y = mood === "look" ? 4 : 0;

  return (
    <svg className={`mascot ${mood}`} viewBox="0 0 100 100" aria-hidden="true">
      <path
        className="mascot-body"
        d="M50 6a44 44 0 0 1 0 88H12a6 6 0 0 1-6-6V50A44 44 0 0 1 50 6z"
      />
      <g className="mascot-face" style={{ transform: `translate(${x}px, ${y}px)` }}>
        <circle className="mascot-eye" cx="35" cy="34" r="6" />
        <circle className="mascot-eye" cx="65" cy="34" r="6" />
        <path className="mascot-mouth" d="M29 52a3 3 0 0 0-3 3 24 24 0 0 0 48 0 3 3 0 0 0-3-3z" />
      </g>
    </svg>
  );
};

export default Mascot;
