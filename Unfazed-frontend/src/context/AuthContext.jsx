import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import authService from "../api/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore authentication after refresh
  useEffect(() => {
    const verifyAuthentication = async () => {
      const token = localStorage.getItem("unfazed_token");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await authService.getProfile();
        const profile = response.user;

        if (!profile || !profile.role) {
          throw new Error("Invalid user profile.");
        }

        setUser(profile);

        localStorage.setItem(
          "unfazed_user",
          JSON.stringify(profile)
        );

      } catch (error) {
        console.error("Authentication verification failed:", error);

        localStorage.removeItem("unfazed_token");
        localStorage.removeItem("unfazed_user");

        setUser(null);

      } finally {
        setLoading(false);
      }
    };

    verifyAuthentication();
  }, []);

  // Login
  const login = async (credentials) => {
    const response = await authService.login(credentials);

    const loggedInUser = response.user;

    if (!response.token || !loggedInUser) {
      throw new Error(
        response.message || "Invalid login response."
      );
    }

    if (!["therapist", "client"].includes(loggedInUser.role)) {
      throw new Error("Invalid account role.");
    }

    localStorage.setItem("unfazed_token", response.token);

    localStorage.setItem(
      "unfazed_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return loggedInUser;
  };

  // Register
  const register = async (userData) => {
    const response = await authService.register(userData);

    if (response.token && response.user) {
      localStorage.setItem("unfazed_token", response.token);

      localStorage.setItem(
        "unfazed_user",
        JSON.stringify(response.user)
      );

      setUser(response.user);
    }

    return response;
  };

  // Logout
  const logout = async () => {
    try {
      await authService.logout();

    } catch (error) {
      console.error("Logout error:", error);

    } finally {
      localStorage.removeItem("unfazed_token");
      localStorage.removeItem("unfazed_user");

      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
}