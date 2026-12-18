import axios from "axios";
import { DEMO_TOKEN, handleDemoRequest } from "./demoAdapter.js";

// Single Axios instance. All API calls go through service modules using this.
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api" });

const defaultAdapter = axios.getAdapter(axios.defaults.adapter);

api.defaults.adapter = async (config) => {
  if (localStorage.getItem("codeverse_token") === DEMO_TOKEN) {
    return handleDemoRequest(config);
  }
  return defaultAdapter(config);
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("codeverse_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Normalise to the contract: { error: { message, code } }
api.interceptors.response.use(
  (res) => res.data.data ?? res.data,
  (err) => {
    const apiError = err.response?.data?.error;
    if (apiError) return Promise.reject(apiError);

    const status = err.response?.status;
    if (!err.response || status >= 502 || (status === 500 && !err.response.data)) {
      return Promise.reject({
        message: "Cannot reach the Codeverse API server. Ensure the backend is running and connected to MongoDB.",
        code: "BACKEND_UNREACHABLE",
      });
    }
    return Promise.reject({ message: err.message, code: "NETWORK_ERROR" });
  }
);

export default api;
