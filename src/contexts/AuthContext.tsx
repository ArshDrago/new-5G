"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type PropsWithChildren,
} from "react";

type AuthContextType = {
  signedIn: boolean;
  setSignedIn: (signedIn: boolean) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  isInitializing: boolean;
  setIsInitializing: (isInitializing: boolean) => void;
  isAuthReady: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = "5g-dashboard-auth";

export function AuthProvider({ children }: PropsWithChildren) {
  const [signedIn, setSignedInState] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Check for existing auth state on mount
  useEffect(() => {
    try {
      const savedAuthState = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedAuthState === "true") {
        setSignedInState(true);
      }
    } catch (error) {
      console.warn("Failed to read auth state from localStorage:", error);
    } finally {
      setIsAuthReady(true);
    }
  }, []);

  // Wrapper function to persist auth state
  const setSignedIn = (value: boolean) => {
    setSignedInState(value);
    try {
      if (value) {
        localStorage.setItem(AUTH_STORAGE_KEY, "true");
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch (error) {
      console.warn("Failed to save auth state to localStorage:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        signedIn,
        setSignedIn,
        isLoading,
        setIsLoading,
        isInitializing,
        setIsInitializing,
        isAuthReady,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
