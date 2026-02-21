"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

export interface AuthUser {
  username: string;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthOpen: boolean;
  setAuthOpen: (open: boolean) => void;
  signIn: (username: string) => Promise<void>;
  signOut: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = typeof window !== "undefined" ? sessionStorage.getItem("gitential_user") : null;
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const signIn = useCallback(async (username: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/github/${encodeURIComponent(username)}`);
      if (!res.ok) {
        if (res.status === 404) throw new Error("GitHub user not found");
        if (res.status === 403) throw new Error("GitHub API rate limit exceeded. Please try again later.");
        throw new Error("Failed to fetch GitHub profile");
      }
      const fullData = await res.json();
      const data = fullData.user;
      const authUser: AuthUser = {
        username: data.login,
        avatar_url: data.avatar_url,
        name: data.name,
        bio: data.bio,
        html_url: data.html_url,
        followers: data.followers,
        following: data.following,
        public_repos: data.public_repos,
      };
      setUser(authUser);
      sessionStorage.setItem("gitential_user", JSON.stringify(authUser));
      setAuthOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("gitential_user");
  }, []);

  if (!mounted) {
    return (
      <AuthContext.Provider
        value={{ user: null, isLoading: false, isAuthOpen: false, setAuthOpen: () => { }, signIn: async () => { }, signOut: () => { }, error: null }}
      >
        {children}
      </AuthContext.Provider>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthOpen, setAuthOpen, signIn, signOut, error }}>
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
