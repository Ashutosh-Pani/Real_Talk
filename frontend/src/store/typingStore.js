import { create } from "zustand";

const useTypingStore = create((set) => ({
  typingUsers: [],

  setTypingUsers: (users) =>
    set({
      typingUsers: users,
    }),

  addTypingUser: (userId) =>
    set((state) => ({
      typingUsers: [...new Set([...state.typingUsers, userId])],
    })),

  removeTypingUser: (userId) =>
    set((state) => ({
      typingUsers: state.typingUsers.filter((id) => id !== userId),
    })),
}));

export default useTypingStore;
