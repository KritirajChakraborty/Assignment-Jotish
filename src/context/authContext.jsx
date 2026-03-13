import { createContext, useContext, useState } from "react";
const AuthContext = createContext();

const VALID_USER = "testuser";
const VALID_PASSWORD = "123456";
const VALID_KEY = "USER_AUTHENTICATED";

export function AuthContextProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(VALID_KEY) === "true";
    } catch {
      return false;
    }
  });

  const login = function (name, password) {
    if (name === VALID_USER && password === VALID_PASSWORD) {
      localStorage.setItem(VALID_KEY, "true");
      setIsAuthenticated(true);
      return { ok: true };
    } else {
      return { ok: false, error: "Invalid credentials!" };
    }
  };

  const logout = function () {
    localStorage.removeItem(VALID_KEY);
    setIsAuthenticated(false);
  };
  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthContextProvider!");
  }
  return context;
};
