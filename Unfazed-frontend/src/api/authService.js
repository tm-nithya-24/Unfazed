import axiosInstance from "./axiosInstance";

const authService = {
  async register(userData) {
    const response = await axiosInstance.post(
      "/auth/register",
      userData
    );

    return response.data;
  },

  async login(credentials) {
    const response = await axiosInstance.post(
      "/auth/login",
      credentials
    );

    return response.data;
  },

  async getProfile() {
    const response = await axiosInstance.get("/auth/profile");

    return response.data;
  },

  async logout() {
    try {
      await axiosInstance.post("/auth/logout");
    } finally {
      localStorage.removeItem("unfazed_token");
      localStorage.removeItem("unfazed_user");
    }
  }
};

export default authService;