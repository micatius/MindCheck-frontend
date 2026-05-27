import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./authContextValue";
import {
  getRolesFromToken,
  getToken,
  getUserFromToken,
  logout as clearStoredToken,
} from "../services/authService";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() => getToken());
  const [user, setUser] = useState<string | null>(() => getUserFromToken());
  const roles = useMemo(() => getRolesFromToken(token), [token]);
  const isAdmin = roles.includes("ROLE_ADMIN");
  const isUser = roles.includes("ROLE_USER");
  const isGuest = roles.includes("ROLE_GUEST") || user === "guest";
  const canCreateMoodEntry = isAdmin || isUser || isGuest;
  const canManageMoodEntry = isAdmin || (isUser && !isGuest);

  function login(user: string, token: string) {
    setUser(user);
    setToken(token);
  }

  function logout() {
    clearStoredToken();
    setUser(null);
    setToken(null);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      roles,
      isAdmin,
      isGuest,
      canCreateMoodEntry,
      canManageMoodEntry,
      login,
      logout,
    }),
    [user, token, roles, isAdmin, isGuest, canCreateMoodEntry, canManageMoodEntry],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
