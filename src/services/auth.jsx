import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "./http.js";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    api("/auth/me", { token })
      .then((j) => setUser(j.user || null))
      .catch(() => {
        localStorage.removeItem("token");
        setToken("");
      });
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      setAuth(nextToken, nextUser) {
        localStorage.setItem("token", nextToken);
        setToken(nextToken);
        setUser(nextUser || null);
      },
      logout() {
        localStorage.removeItem("token");
        setToken("");
        setUser(null);
      }
    }),
    [token, user]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const v = useContext(AuthCtx);
  if (!v) throw new Error("AuthProvider missing");
  return v;
}

