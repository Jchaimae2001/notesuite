import axios from "axios";

// Base URL of your Spring Boot backend
const API_URL = "http://localhost:8080/api/auth";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Axios interceptor to attach JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

// -------------------------
// Types
// -------------------------
export interface SignupData {
  username: string;
  fullName: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string,
  password: string;
}

export interface LoginResponse {
  id: number;
  token: string;
  username: string;
  email: string;
}

// -------------------------
// API calls
// -------------------------

/**
 * Register a new user
 */
export const registerUser = async (data: SignupData): Promise<void> => {
  await api.post("/register", data);
};

/**
 * Login a user
 */
export const loginUser = async (data: LoginData): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", data);
  return response.data;
};

export default api;
