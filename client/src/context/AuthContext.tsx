/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useState } from "react";

// API function to fetch currently logged-in user
import { getCurrentUser } from "../services/authService";

// User object shape
interface User {
  _id: string;
  name?: string;
  email: string;
}

// Context structure
interface AuthContextType {
  user: User | null;

  // Save token + user after login
  login: (token: string, userData: User) => void;

  // Clear authentication
  logout: () => void;
}

// Create Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider wraps whole app
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Login function
  const login = (token: string, userData: User) => {
    // Save JWT token
    localStorage.setItem("token", token);

    // Update global state
    setUser(userData);
  };

  // Logout function
  const logout = () => {
    // remove token from browser storage
    localStorage.removeItem("token");

    // Clean user state
    setUser(null);
  };

  // Session restoration
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const userData = await getCurrentUser();

        setUser(userData);
      } catch (error) {
        console.log(error);
        logout();
      }
    };

    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
