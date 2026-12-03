import { createContext, useCallback, useEffect, useState } from 'react';
import {
  loginRequest,
  registerRequest,
  getMe,
  updateMe,
} from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }, []);

  // Al cargar la app (o cambiar el token) recupera al usuario
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    let activo = true;
    getMe()
      .then((data) => activo && setUser(data))
      .catch(() => activo && logout())
      .finally(() => activo && setLoading(false));
    return () => {
      activo = false;
    };
  }, [token, logout]);

  const guardarSesion = (data) => {
    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const login = async (email, password) => {
    guardarSesion(await loginRequest(email, password));
  };

  const register = async (datos) => {
    guardarSesion(await registerRequest(datos));
  };

  const updateProfile = async (datos) => {
    const actualizado = await updateMe(datos);
    setUser(actualizado);
    return actualizado;
  };

  const value = {
    token,
    user,
    loading,
    isAuthenticated: !!token,
    login,
    register,
    updateProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}