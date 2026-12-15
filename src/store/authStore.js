import { create } from "zustand";
import { loginUser } from "../services/authService";

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });

    try {
      const data = await loginUser(email, password);

      // Supports a plain JWT string or common JSON token fields.
      const token =
        typeof data === "string"
          ? data
          : data?.token || data?.accessToken || data?.jwt;

      if (!token) {
        throw new Error("JWT token was not found in the response.");
      }

      localStorage.setItem("token", token);

      set({
        token,
        isAuthenticated: true,
        loading: false,
        error: null,
      });

      return true;
    } catch (error) {
      const message =
        error.response?.status === 401
          ? "Invalid email or password."
          : error.response?.data?.message ||
            error.message ||
            "Login failed. Please try again.";

      set({
        loading: false,
        error: message,
      });

      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("token");

    set({
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },
}));
