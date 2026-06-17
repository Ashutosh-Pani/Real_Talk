import { create } from "zustand";

const useChatStore = create((set) => ({
  conversations: [],
  selectedConversation: null,
  messages: [],

  setConversations: (conversations) =>
    set({
      conversations,
    }),

  setSelectedConversation: (conversation) =>
    set({
      selectedConversation: conversation,
      messages: [], // clear old messages when switching chats
    }),

  setMessages: (messages) =>
    set({
      messages,
    }),

  addMessage: (message) =>
    set((state) => {
      const exists = state.messages.some((m) => m.id === message.id);

      if (exists) {
        return state;
      }

      return {
        messages: [...state.messages, message],
      };
    }),
}));

export default useChatStore;
