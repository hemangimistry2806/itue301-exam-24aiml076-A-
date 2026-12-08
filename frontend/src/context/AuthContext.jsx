import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ customer: null, token: null, role: null });

  // Demo login sirf frontend routes dikhane ke liye hai; yeh secure authentication nahi hai.
  function login(name, role) {
    setAuth({ customer: { name }, token: 'demo-token', role });
  }

  // Logout par protected pages ke liye token aur user data dono clear hote hain.
  function logout() {
    setAuth({ customer: null, token: null, role: null });
  }

  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
}

// Is hook se components ko shared auth state seedhe milti hai.
export function useAuth() {
  return useContext(AuthContext);
}
