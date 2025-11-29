import axios from "axios";
import * as SecureStore from "expo-secure-store";

// Base URL for the Java/Spring Boot backend
// For web / local development, backend runs on localhost:9099 (see `sms` application.properties)
// For physical devices, use your machine's LAN IP address (found via: ipconfig)
const API_BASE_URL = "http://10.248.198.3:9099";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 seconds timeout
});

// Add token to requests
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;

