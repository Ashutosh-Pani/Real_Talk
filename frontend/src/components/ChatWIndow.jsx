import { useEffect, useRef } from "react";
import useChatStore from "../store/chatStore";
import MessageInput from "./MessageInput";
import useAuthStore from "../store/authStore";
import { getMessages, sendMessage } from "../api/message.api";
import useSocketStore from "../store/socketStore";
import useTypingStore from "../store/typingStore";

function ChatWindow() {
  const user = useAuthStore((state) => state.user);

  const messagesEndRef = useRef(null);

  const { selectedConversation, messages, setMessages, addMessage } =
    useChatStore();

  const { typingUsers, addTypingUser, removeTypingUser } = useTypingStore();

  const socket = useSocketStore((state) => state.socket);

  const handleSendMessage = async (text) => {
    try {
      if (!user) {
        console.error("User not authenticated");
        return;
      }

      const receiverId =
        selectedConversation.userOneId === user.id
          ? selectedConversation.userTwoId
          : selectedConversation.userOneId;

      const newMessage = await sendMessage(receiverId, text);

      addMessage(newMessage);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedConversation) return;

      try {
        const data = await getMessages(selectedConversation.id);

        setMessages(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMessages();
  }, [selectedConversation, setMessages]);

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      addMessage(message);
    };

    const handleUserTyping = ({ userId }) => {
      addTypingUser(userId);
    };

    const handleUserStopTyping = ({ userId }) => {
      removeTypingUser(userId);
    };

    socket.on("newMessage", handleNewMessage);

    socket.on("userTyping", handleUserTyping);

    socket.on("userStopTyping", handleUserStopTyping);

    return () => {
      socket.off("newMessage", handleNewMessage);

      socket.off("userTyping", handleUserTyping);

      socket.off("userStopTyping", handleUserStopTyping);
    };
  }, [socket, addMessage, addTypingUser, removeTypingUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  if (!selectedConversation) {
    return (
      <div className="flex-1 p-4">
        <h2 className="text-xl font-bold">Select a conversation</h2>
      </div>
    );
  }

  const otherUser =
    selectedConversation.userOneId === user?.id
      ? selectedConversation.userTwo
      : selectedConversation.userOne;

  const isTyping = typingUsers.includes(otherUser.id);

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold">{otherUser.username}</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-2">
          {messages.map((message) => {
            const isMine = message.senderId === user?.id;

            return (
              <div
                key={message.id}
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`
                    max-w-xs
                    rounded
                    p-2
                    ${isMine ? "bg-blue-500 text-white" : "bg-gray-200"}
                  `}
                >
                  <div className="text-xs mb-1 opacity-70">
                    {isMine ? "Me" : otherUser.username}
                  </div>

                  {message.text}
                  <div className="text-[10px] mt-1 opacity-70">
                    {new Date(message.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {isTyping && (
        <div className="px-4 pb-2 text-sm text-gray-500 italic">
          {otherUser.username} is typing...
        </div>
      )}

      <MessageInput onSend={handleSendMessage} />
    </div>
  );
}

export default ChatWindow;
