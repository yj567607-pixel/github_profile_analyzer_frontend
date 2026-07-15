import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { api } from '../services/api';
import { storage } from '../utils/storage';
import { User, AuthResponse } from '../types';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signup: (data: { email: string; username: string; password: string; firstName?: string; lastName?: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const handleAuthResponse = useCallback((response: AuthResponse) => {
    storage.setToken(response.accessToken);
    storage.setRefreshToken(response.refreshToken);
    setUser(response.user);
  }, []);

  useEffect(() => {
    const token = storage.getToken();
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, rememberMe = false) => {
    const response = await api.post('/api/auth/login', { email, password, rememberMe });
    if (response.data.success) {
      handleAuthResponse(response.data.data);
      toast.success('Welcome back!');
    } else {
      throw new Error(response.data.message);
    }
  };

  const signup = async (data: { email: string; username: string; password: string; firstName?: string; lastName?: string }) => {
    const response = await api.post('/api/auth/signup', data);
    if (response.data.success) {
      handleAuthResponse(response.data.data);
      toast.success('Account created successfully!');
    } else {
      throw new Error(response.data.message);
    }
  };

  const logout = useCallback(() => {
    storage.clearAll();
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    toast.success('Logged out successfully');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
