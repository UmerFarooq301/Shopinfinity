import React, { createContext, useCallback, useState, useContext } from "react";

const AuthUIContext = createContext(null);

export function AuthUIProvider({ children }) {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = useCallback(() => setShowPassword((s) => !s), []);
  return (
    <AuthUIContext.Provider value={{ showPassword, togglePassword }}>
      {children}
    </AuthUIContext.Provider>
  );
}

export const useAuthUI = () => useContext(AuthUIContext);
