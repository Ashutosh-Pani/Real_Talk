import { useState, useRef } from "react";
import useSocketStore from "../store/socketStore";
import useChatStore from "../store/chatStore";
import useAuthStore from "../store/authStore";

function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const typingTimeoutRef = useRef(null);

  const socket = useSocketStore(
    (state) => state.socket
  );

  const user = useAuthStore(
    (state) => state.user
  );

  const selectedConversation =
    useChatStore(
      (state) =>
        state.selectedConversation
    );

  const getReceiverId = () => {
    if (
      !selectedConversation ||
      !user
    )
      return null;

    return selectedConversation.userOneId ===
      user.id
      ? selectedConversation.userTwoId
      : selectedConversation.userOneId;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    onSend(text);

    const receiverId =
      getReceiverId();

    if (socket && receiverId) {
      socket.emit(
        "stopTyping",
        {
          receiverId,
        }
      );
    }

    setText("");
  };

  const handleChange = (e) => {
    const value = e.target.value;

    setText(value);

    const receiverId =
      getReceiverId();

    if (
      !socket ||
      !receiverId
    )
      return;

    socket.emit("typing", {
      receiverId,
    });

    clearTimeout(
      typingTimeoutRef.current
    );

    typingTimeoutRef.current =
      setTimeout(() => {
        socket.emit(
          "stopTyping",
          {
            receiverId,
          }
        );
      }, 1000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t p-4 flex gap-2"
    >
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type a message..."
        className="flex-1 border rounded p-2"
      />

      <button
        type="submit"
        className="border rounded px-4"
      >
        Send
      </button>
    </form>
  );
}

export default MessageInput;