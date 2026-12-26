import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { API, config, handleError } from "../api";
import Avatar from "../components/Avatar";
import styles from "./Messages.module.css";

const Messages = () => {
  // /messages -> id is undefined (no chat is open)
  // /messages/123 -> id is the id of the open conversation
  const { id } = useParams();
  const me = useSelector((state) => state.auth.user);

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // get the conversations and the messages every 3 seconds,
  // so the new messages appear without refresh
  useEffect(() => {
    setMessages([]); // clear the old chat

    // becomes true when I leave this chat, so a late response
    // of the old chat doesn't appear inside the new chat
    let closed = false;

    const getData = () => {
      axios
        .get(`${API}/messages`, config())
        .then((res) => !closed && setConversations(res.data.data.conversations))
        .catch((err) => handleError(err));

      if (id) {
        axios
          .get(`${API}/messages/${id}`, config())
          .then((res) => !closed && setMessages(res.data.data.messages))
          .catch((err) => handleError(err));
      }
    };

    getData();
    const interval = setInterval(getData, 3000);

    return () => {
      closed = true;
      clearInterval(interval);
    };
  }, [id]);

  const handleSend = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/messages/${id}`, { text: text }, config())
      .then((res) => {
        // the newest message is the first in the array
        setMessages([res.data.data.message, ...messages]);
        setText("");
      })
      .catch((err) => handleError(err));
  };

  const current = conversations.find((item) => item._id === id);

  return (
    <div className="row g-3">
      {/* conversations list */}
      <div className="col-12 col-lg-4">
        <div className="card p-2">
          <h5 className="p-2 mb-0">Chats</h5>
          {conversations.map((item) => (
            <Link
              key={item._id}
              to={`/messages/${item._id}`}
              className={`${styles.conversation} ${
                item._id === id ? "selected" : ""
              }`}
            >
              <Avatar user={item.user} />
              <div className="overflow-hidden">
                <b>{item.user ? item.user.name : "Unknown"}</b>
                <div className={styles.lastMessage}>{item.lastMessage}</div>
              </div>
            </Link>
          ))}
          {conversations.length === 0 && (
            <p className="p-2 mb-0">
              No chats yet. Open the profile of a user and click Message.
            </p>
          )}
        </div>
      </div>

      {/* the open chat */}
      <div className="col-12 col-lg-8">
        {id ? (
          <div className="card p-3">
            <b>{current && current.user ? current.user.name : "Chat"}</b>
            <div className={styles.box}>
              {messages.map((message) => (
                <div
                  key={message._id}
                  className={`${styles.bubble} ${
                    message.senderId === me._id ? styles.sender : styles.receiver
                  }`}
                >
                  {message.text}
                </div>
              ))}
            </div>
            <form className="d-flex gap-2 mt-2" onSubmit={handleSend}>
              <input
                type="text"
                className="form-control"
                placeholder="Write a message"
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
              />
              <button className="btn btn-primary" type="submit">
                Send
              </button>
            </form>
          </div>
        ) : (
          <div className="card p-3">Choose a chat to start</div>
        )}
      </div>
    </div>
  );
};

export default Messages;
