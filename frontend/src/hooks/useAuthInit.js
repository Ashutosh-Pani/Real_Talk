import { useEffect } from "react";
import useAuthStore from "../store/authStore";
import { getCurrentUser } from "../api/auth.api";
import { connectSocket } from "../socket/socket";
import useSocketStore from "../store/socketStore";
import useOnlineUsersStore from "../store/onlineUsersStore";

const useAuthInit = () => {
  const { token, setAuth, logout } = useAuthStore();

  const setSocket = useSocketStore((state) => state.setSocket);

  const setOnlineUsers = useOnlineUsersStore((state) => state.setOnlineUsers);

  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) return;

      try {
        const user = await getCurrentUser();

        setAuth({
          user,
          token,
        });

        const socket = connectSocket(token);

        setSocket(socket);

        socket.on("onlineUsers", (users) => {
          setOnlineUsers(users);
        });
      } catch (error) {
        console.error(error);

        logout();
      }
    };

    initializeAuth();
  }, [token, setAuth, logout, setSocket, setOnlineUsers]);
};

export default useAuthInit;
