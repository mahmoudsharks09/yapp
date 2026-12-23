import { useEffect, useId, useRef, useState } from "react";
import api from "../api/api";
import Avatar from "./Avatar";

// The "@word" just before the cursor
const TYPING = /(?:^|[^\p{L}\p{N}_@.])@([\p{L}\p{N}]{1,30})$/u;

const getWord = (input) => {
  const match = input.value.slice(0, input.selectionStart).match(TYPING);
  return match ? match[1] : "";
};

// An input (or a textarea) that suggests people after "@".
// onChange gets the new text. above: open the list above the input
const MentionInput = ({ as: Tag = "textarea", above = false, value, onChange, ...props }) => {
  const [word, setWord] = useState("");
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const listId = useId();

  const isOpen = word !== "" && users.length > 0;

  // Wait until the typing stops for a moment, then ask for the names
  useEffect(() => {
    if (!word) {
      setUsers([]);
      return;
    }
    let active = true;
    const timer = setTimeout(() => {
      api
        .get("/users", { params: { q: word } })
        .then((res) => {
          if (!active) return;
          setUsers(res.data.data.users);
          setSelected(0);
        })
        .catch((err) => console.log(err));
    }, 200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [word]);

  const handleChange = (e) => {
    onChange(e.target.value);
    setWord(getWord(e.target));
  };

  // Replace "@sa" with "@sara " and keep the cursor after it
  const choose = (user) => {
    const input = inputRef.current;
    const typed = getWord(input);
    setWord("");
    if (!typed) return;

    const end = input.selectionStart;
    const before = `${value.slice(0, end - typed.length)}${user.username} `;
    onChange(before + value.slice(end));
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(before.length, before.length);
    });
  };

  const handleKeyDown = (e) => {
    // The keyboard is still building a letter, so the key is not for us (229 is for Safari)
    if (!isOpen || e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "ArrowDown") setSelected((selected + 1) % users.length);
    else if (e.key === "ArrowUp") setSelected((selected - 1 + users.length) % users.length);
    else if (e.key === "Enter" || e.key === "Tab") choose(users[selected]);
    else if (e.key === "Escape") setWord("");
    else return;
    e.preventDefault();
  };

  return (
    <div className="mention-box">
      <Tag
        {...props}
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onBlur={() => setWord("")}
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={isOpen ? `${listId}-${selected}` : undefined}
      />
      {isOpen && (
        <ul
          id={listId}
          className={above ? "mention-list above" : "mention-list"}
          role="listbox"
          aria-label="People"
        >
          {users.map((user, index) => (
            <li
              key={user._id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === selected}
              className={index === selected ? "list-row active" : "list-row"}
              onMouseDown={(e) => e.preventDefault()} // keep the focus in the input
              onClick={() => choose(user)}
            >
              <Avatar user={user} size={34} />
              <div className="text-truncate">
                <div className="fw-semibold text-truncate">{user.name}</div>
                <div className="small text-secondary text-truncate">@{user.username}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MentionInput;
