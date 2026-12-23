import { Link } from "react-router-dom";

// The same rule as backend/utils/mentions.js
const MENTION = /(^|[^\p{L}\p{N}_@.])@([a-z0-9]{3,30})(?![a-z0-9_])/giu;

// Turns "@sara" into a link, only if the backend found that user
const MentionText = ({ text, mentions = [] }) => {
  // split() with two groups gives: text, symbol before, username, text, symbol before, ...
  const parts = text.split(MENTION);

  return parts.map((part, index) => {
    if (index % 3 !== 2) return part;
    const user = mentions.find((item) => item.username === part.toLowerCase());
    if (!user) return `@${part}`;
    return (
      // ltr keeps the "@" before the name inside Arabic text
      <Link key={index} to={`/profile/${user._id}`} className="mention" dir="ltr">
        @{part}
      </Link>
    );
  });
};

export default MentionText;
