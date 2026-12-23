import axios from "axios";

export const API_HOST = import.meta.env.VITE_API_HOST || "http://localhost:3000";

// The same types that the backend accepts
export const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif";

const api = axios.create({ baseURL: `${API_HOST}/api` });

// Send the token with every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token expired, clean the session and go to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  },
);

// Read the error message from the JSend response
export const getErrorMessage = (err) => {
  const data = err.response?.data?.data;
  if (data?.details) return data.details.join(", ");
  return data?.message || "Something went wrong, try again";
};

export default api;
