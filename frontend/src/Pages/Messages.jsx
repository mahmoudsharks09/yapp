import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { TbMessageCircle } from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import Avatar from "../Components/Avatar";
import Chat from "../Components/Chat";
import Empty from "../Components/Empty";

const Messages = () => {
  const { id } = useParams();
  const me = useSelector((state) => state.auth.user);
  const [conversations, setConversations] = useState([]);
  const [error, setError] = useState("");

  const getConversations = () => {
    api
      .get("/conversations")
      .then((res) => setConversations(res.data.data.conversations))
      .catch((err) => setError(getErrorMessage(err)));
  };

  useEffect(getConversations, [id]);

  // The other person in a conversation
  const getOther = (conversation) => conversation.participants.find((user) => user._id !== me._id);

  const current = conversations.find((conversation) => conversation._id === id);

  return (
    <div className={id ? "card messages chat-open" : "card messages"}>
      <div className="messages-list">
        <h1 className="page-title px-2 pt-2">Messages</h1>
        {error && <p className="text-danger px-2">{error}</p>}
        {conversations.length === 0 && (
          <Empty icon={TbMessageCircle} text="Open a profile and press Message to start a chat." />
        )}
        {conversations.map((conversation) => {
          const other = getOther(conversation);
          if (!other) return null;
          return (
            <NavLink
              key={conversation._id}
              to={`/messages/${conversation._id}`}
              className="list-row"
            >
              <Avatar user={other} />
              <div className="text-truncate">
                <div className="fw-semibold text-truncate">{other.name}</div>
                <div className="small text-secondary text-truncate">{conversation.lastMessage}</div>
              </div>
            </NavLink>
          );
        })}
      </div>

      {id ? (
        <Chat
          key={id}
          conversationId={id}
          other={current && getOther(current)}
          onSent={getConversations}
        />
      ) : (
        <div className="chat justify-content-center">
          <Empty icon={TbMessageCircle} text="Choose a chat to read it here." />
        </div>
      )}
    </div>
  );
};

export default Messages;
