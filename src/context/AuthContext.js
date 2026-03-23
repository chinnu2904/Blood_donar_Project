import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    console.log('Login:', email);
    setUser({ email, name: 'Demo User', role: 'donor' });
    return { success: true };
  };

  const register = async (userData) => {
    console.log('Register:', userData);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const value = { user, login, register, logout, isAuthenticated: !!user };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
