import { createContext, useContext, useState } from 'react';
import api from '../services/api';

// createContext gives us a "box" that any component in the tree can read from,
// without us having to pass props down manually through every layer.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Initialize state directly from localStorage so a page refresh
  // doesn't log the user out.
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('relastic_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('relastic_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('relastic_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('relastic_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// A small custom hook so components just call useAuth() instead of
// importing useContext + AuthContext every time.
export function useAuth() {
  return useContext(AuthContext);
}
