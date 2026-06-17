import api from "./axios";

export const registerUser = async (formData) => {
  const response = await api.post("/auth/register", formData);

  return response.data;
};

export const loginUser = async (formData) => {
  const response = await api.post("/auth/login", formData);

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};
