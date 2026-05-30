// /* eslint-disable react-refresh/only-export-components */
// import {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useState,
//   useMemo,
// } from "react";
// import { getCurrentUser } from "../services/authService";

// // ---------------- User Type ----------------
// interface User {
//   _id: string;
//   name?: string;
//   email: string;
// }

// // ------------------ Context Type ---------------
// interface AuthContextType {
//   user: User | null;
//   loading: boolean;
//   login: (token: string, userData: User) => void;
//   logout: () => void;
// }

// // ------------------ Create Context ------------------
// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // ------------------ Provider ----------------
// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   // ---------------- Logout (Memoized) ----------------
//   const logout = useCallback(() => {
//     localStorage.removeItem("token");
//     setUser(null);
//   }, []);

//   // ---------------- Login (FIXED: Now Memoized) ----------------
//   const login = useCallback((token: string, userData: User) => {
//     localStorage.setItem("token", token);
//     setUser(userData);
//   }, []);

//   // ---------------- Restore Session ----------------
//   useEffect(() => {
//     let isMounted = true; // Prevents race conditions on slow network connections

//     const loadUser = async () => {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         if (isMounted) setLoading(false);
//         return;
//       }

//       try {
//         const userData = await getCurrentUser();
//         if (isMounted) {
//           setUser(userData);
//         }
//       } catch (error) {
//         console.error("Session restoration failed:", error);
//         logout();
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     loadUser();

//     return () => {
//       isMounted = false; // Cleanup token validation tracking on unmount
//     };
//   }, [logout]);

//   // ---------------- Optimize Value Re-renders ----------------
//   const contextValue = useMemo(
//     () => ({
//       user,
//       loading,
//       login,
//       logout,
//     }),
//     [user, loading, login, logout],
//   );

//   return (
//     <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
//   );
// };

// // ---------------- Custom Hook ----------------
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth must be used inside an AuthProvider");
//   }
//   return context;
// };


/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useMemo,
} from "react";
import { getCurrentUser } from "../services/authService";

// ---------------- User Type ----------------
interface User {
  _id: string;
  name?: string;
  email: string;
  role: string;
}

interface DirectUserResponse {
  _id: string;
  name?: string;
  email: string;
  role?: string;
}

interface WrappedUserResponse {
  user: {
    id: string;
    name?: string;
    email: string;
    role?: string;
  };
}

type GetCurrentUserResponse = DirectUserResponse | WrappedUserResponse;
// ------------------ Context Type ---------------
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
}

// ------------------ Create Context ------------------
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ------------------ Provider ----------------
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // ---------------- Logout (Memoized) ----------------
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);

  // ---------------- Login (FIXED: Now Memoized) ----------------
  const login = useCallback((token: string, userData: User) => {
    localStorage.setItem("token", token);
    setUser(userData);
  }, []);

  // ---------------- Restore Session ----------------
  // ---------------- Restore Session ----------------
  useEffect(() => {
    let isMounted = true; // Prevents race conditions on slow network connections

    const loadUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        // 1. Explicitly cast or handle the response dynamically
        const responseData = await getCurrentUser() as GetCurrentUserResponse;

        if (responseData) {
          let extractedUser: User | null = null;

          // 2. Safely inspect if the response wraps the user data inside a '.user' property
          if ("user" in responseData) {
            extractedUser = {
              _id: responseData.user.id,// Handles both id styles
              name: responseData.user.name,
              email: responseData.user.email,
              role: responseData.user.role || "candidate",
            };
          } else {
            // Otherwise, it's the flat direct database profile object
            extractedUser = {
              _id: responseData._id,
              name: responseData.name,
              email: responseData.email,
              role: responseData.role || "candidate",
            };
          }

          if (isMounted && extractedUser) {
            setUser(extractedUser);
          }
        }
      } catch (error) {
        console.error("Session restoration failed:", error);
        localStorage.removeItem("token");
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadUser();

    return () => {
      isMounted = false; // Cleanup token validation tracking on unmount
    };
  }, []);

  // ---------------- Optimize Value Re-renders ----------------
  const contextValue = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
    }),
    [user, loading, login, logout],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// ---------------- Custom Hook ----------------
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
};
