import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { TbArrowLeft, TbSend } from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import Avatar from "./Avatar";

const Chat = ({ conversationId, other, onSent }) => {
  const me = useSelector((state) => state.auth.user);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const boxRef = useRef(null);

  // Ask for new messages every 3 seconds
  useEffect(() => {
    const getMessages = () => {
      api
        .get(`/conversations/${conversationId}/messages`)
        .then((res) => setMessages(res.data.data.messages))
        .catch((err) => setError(getErrorMessage(err)));
    };

    getMessages();
    const timer = setInterval(getMessages, 3000);
    return () => clearInterval(timer);
  }, [conversationId]);

  // Scroll to the last message only when a new one arrives
  useEffect(() => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [messages.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    api
      .post(`/conversations/${conversationId}/messages`, { text })
      .then((res) => {
        setMessages((old) => [...old, res.data.data.message]);
        setText("");
        onSent();
      })
      .catch((err) => setError(getErrorMessage(err)));
  };

  return (
    <div className="chat">
      <div className="d-flex align-items-center gap-2 p-3 border-bottom">
        <Link to="/messages" className="btn btn-icon d-md-none" aria-label="Back to messages">
          <TbArrowLeft />
        </Link>
        {other && (
          <Link
            to={`/profile/${other._id}`}
            className="d-flex align-items-center gap-2 fw-semibold text-body"
          >
            <Avatar user={other} size={36} />
            {other.name}
          </Link>
        )}
      </div>

      <div className="chat-box" ref={boxRef}>
        {messages.map((message) => (
          <div
            key={message._id}
            className={message.sender === me._id ? "bubble sender" : "bubble receiver"}
            dir="auto"
          >
            {message.text}
          </div>
        ))}
      </div>

      {error && <p className="text-danger px-3 mb-0">{error}</p>}
      <form className="d-flex gap-2 p-3" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control"
          dir="auto"
          placeholder="Write a message"
          aria-label="Message"
          maxLength="1000"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <button className="btn btn-primary" aria-label="Send message">
          <TbSend size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
