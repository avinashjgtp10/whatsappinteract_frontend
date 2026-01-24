import api from "../api/axios";

// REGISTER
export const registerApi = (data) => {
  return api.post("/api/auth/register", data);
};

// LOGIN
export const loginApi = (data) => {
  return api.post("/api/auth/login", data);
};
