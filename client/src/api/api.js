import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api"
});

export const setAuthHeaders = (role, username) => {
  api.defaults.headers.common["x-user-role"] = role;
  api.defaults.headers.common["x-username"] = username;
};

export default api;
