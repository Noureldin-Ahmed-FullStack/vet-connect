"use client";

import { createContext, useContext, useState, useEffect } from "react";

export interface UserType {
  id: number;
  name: string;
  email: string;
  clinic: number | null;
  created_at: string;
  role: string;
}

interface UserContextValue {
  user: UserType | null;
  setUser: (user: UserType | null) => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be inside UserProvider");
  return context;
};

export function UserProvider({ children, initialUser }: { children: React.ReactNode; initialUser: UserType | null }) {
  const [user, setUser] = useState<UserType | null>(initialUser);

  // ⚡ Sync state with server-provided initialUser on redirect/hydration
  useEffect(() => {
    setUser(initialUser);
  }, [initialUser]);
  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
}