import api from "./axios";

export const getConversations = async () => {
  const response = await api.get(`/messages/conversations`);

  return response.data;
};

export const getMessages = async (conversationId) => {
  const response = await api.get(`/messages/${conversationId}`);

  return response.data;
};

export const sendMessage = async (receiverId, text) => {
  const response = await api.post("/messages/send", {
    receiverId,
    text,
  });

  return response.data;
};
