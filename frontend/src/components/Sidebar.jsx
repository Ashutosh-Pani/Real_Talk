import { useEffect } from "react";
import { getConversations } from "../api/message.api";
import useChatStore from "../store/chatStore";
import useOnlineUsersStore from "../store/onlineUsersStore";
import useAuthStore from "../store/authStore";

function Sidebar() {
  const user = useAuthStore(
    (state) => state.user
  );

  const onlineUsers =
    useOnlineUsersStore(
      (state) => state.onlineUsers
    );

  const {
    conversations,
    setConversations,
    selectedConversation,
    setSelectedConversation,
  } = useChatStore();

  useEffect(() => {
    const fetchConversations =
      async () => {
        try {
          const data =
            await getConversations();

          setConversations(data);
        } catch (error) {
          console.error(error);
        }
      };

    fetchConversations();
  }, [setConversations]);

  return (
    <div className="w-80 border-r p-4">
      <h2 className="text-xl font-bold mb-4">
        Conversations
      </h2>

      <div className="space-y-2">
        {conversations.map(
          (conversation) => {
            const isUserOne =
              conversation.userOneId ===
              user?.id;

            const otherUser =
              isUserOne
                ? conversation.userTwo
                : conversation.userOne;

            const isOnline =
              onlineUsers.includes(
                otherUser.id
              );

            const latestMessage =
              conversation.messages?.[0];

            let preview = "No messages yet";

            if (latestMessage) {
              preview =
                latestMessage.senderId ===
                user?.id
                  ? `You: ${latestMessage.text}`
                  : latestMessage.text;
            }

            return (
              <button
                key={conversation.id}
                onClick={() =>
                  setSelectedConversation(
                    conversation
                  )
                }
                className={`w-full text-left p-3 border rounded transition ${
                  selectedConversation?.id ===
                  conversation.id
                    ? "bg-gray-200"
                    : "hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      isOnline
                        ? "bg-green-500"
                        : "bg-gray-400"
                    }`}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="font-medium">
                      {otherUser.username}
                    </div>

                    <div className="text-sm text-gray-500 truncate">
                      {preview}
                    </div>
                  </div>
                </div>
              </button>
            );
          }
        )}
      </div>
    </div>
  );
}

export default Sidebar;