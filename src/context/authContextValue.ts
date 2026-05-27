import { createContext } from "react";

export type AuthContextValue = {
  user: string | null;
  token: string | null;
  roles: string[];
  isAdmin: boolean;
  isGuest: boolean;
  canCreateMoodEntry: boolean;
  canManageMoodEntry: boolean;
  login: (user: string, token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
