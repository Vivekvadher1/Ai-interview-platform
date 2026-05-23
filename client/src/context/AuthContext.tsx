/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";

// API function to fetch currently logged-in user
import { getCurrentUser } from "../services/authService";

// ---------------- User Type ----------------
interface User {
  _id: string;
  name?: string;
  email: string;
}

// ------------------ Context type ---------------
interface AuthContextType {
  user: User | null;

  loading: boolean;

  // Save token + user after login
  login: (token: string, userData: User) => void;

  // Clear authentication
  logout: () => void;
}

// ------------------ Create Context ------------------
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ------------------ Provider ----------------
export const AuthProvider = ({
  children
}: {
  children: React.ReactNode
}) => {

  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  // ---------------- Login ----------------
  const login = (
    token: string,
    userData: User
  ) => {

    // Save JWT token
    localStorage.setItem("token", token);

    // Update global state
    setUser(userData);
  };

  // ---------------- Logout ----------------
  const logout = useCallback(() => {
    // remove token from browser storage
    localStorage.removeItem("token");

    // Clean user state
    setUser(null);
  }, [])

  // ---------------- Restore Session ----------------

  useEffect(() => {
    const loadUser = async () => {
      try {

        const token = localStorage.getItem("token");

        if (!token) {
          setLoading(false);
          return;
        };


        const userData = await getCurrentUser();

        setUser(userData);

      } catch (error) {
        console.log(error);
        logout();
      } finally {
        setLoading(false)
      }
    };

    loadUser();
  }, [logout]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ---------------- Custom Hook ----------------
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};
