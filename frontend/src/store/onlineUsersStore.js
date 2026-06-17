import { create } from "zustand";

const useOnlineUsersStore = create((set) => ({
  onlineUsers: [],

  setOnlineUsers: (users) =>
    set({
      onlineUsers: users,
    }),
}));

export default useOnlineUsersStore;
