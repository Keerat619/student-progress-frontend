import axios from "axios";

const API = axios.create({
  baseURL: "https://student-progress-backend-qb3o.onrender.com/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("spr_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
