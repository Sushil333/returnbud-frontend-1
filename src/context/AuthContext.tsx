// AuthProvider.tsx
"use client";
import { createContext, ReactNode, useState } from "react";
import { login as loginApi } from "@/api/authService";
// NOTE: Ensure your loginApi return type is correctly handled.
// Assuming it returns { data: string } (the token).

// --- Type Definitions ---

/**
 * Defines the structure of the user object stored in state and localStorage.
 */
export type User = {
  email: string;
  firstName: string;
  lastName: string;
  profilePicture?: string;
  token: string;
};

/**
 * Defines the shape of the value provided by the AuthContext.
 */
export type AuthContextValue = {
  user: User | null;
  loading: boolean;
  error: string | null;
  // Assuming userData is the structure needed for your API call
  login: (
    userData: Omit<User, "token"> & { providerToken: string }
  ) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
};

// --- Context Creation ---

// The initial context value, asserting its type to AuthContextValue
export const AuthContext = createContext<AuthContextValue>(
  {} as AuthContextValue
);

// --- Auth Provider Component ---

/**
 * Helper function to safely parse user data from localStorage.
 * IMPORTANT: Includes a check for the 'window' object to prevent SSR errors.
 */
const getInitialUser = (): User | null => {
  // FIX: Check if we are running in the browser environment
  if (typeof window === "undefined") {
    return null; // Return null during server rendering
  }

  const stored = localStorage.getItem("user");
  if (stored) {
    try {
      // Assert the parsed object as the User type
      return JSON.parse(stored) as User;
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      localStorage.removeItem("user"); // Clean up corrupted data
      return null;
    }
  }
  return null;
};

// Define props type for AuthProvider
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // State to hold the current user, initialized from localStorage via getInitialUser
  // The state will be null on the server, and hydrated on the client.
  const [user, setUser] = useState<User | null>(getInitialUser);

  // State for loading and error status
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  /**
   * Handles the user login process.
   */
  const login = async (
    userData: Omit<User, "token"> & { providerToken: string }
  ) => {
    setLoading(true);
    setError(null);
    try {
      // Step 1: Call API service to get the token
      // The argument structure for loginApi might need adjustment based on your backend
      const res = await loginApi(userData);

      // Step 2: Construct the User object for state and localStorage
      const newUser: User = {
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        profilePicture: userData.profilePicture,
        // Assuming res.data is the JWT token string
        token: res.data,
      };

      setUser(newUser);

      // Step 3: Persist data to localStorage, guarded against SSR
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(newUser));
      }
    } catch (err) {
      setError("Login failed. Please check your credentials.");
      console.error("Login API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logs out the user by clearing state and localStorage.
   */
  const logout = () => {
    setUser(null);
    // Guard localStorage removal against SSR
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
    }
  };

  // The value provided by the context provider
  const contextValue: AuthContextValue = {
    user,
    loading,
    error,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
