import axios from "axios";

const api = axios.create({
  baseURL: "/api", // change to real backend
  timeout: 10000,
});

export default api;
