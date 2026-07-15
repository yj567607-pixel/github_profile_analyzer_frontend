import { api } from './api';
import { ApiResponse, AuthResponse } from '../types';

export const authService = {
  async login(email: string, password: string, rememberMe = false): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', { email, password, rememberMe });
    return response.data.data;
  },

  async signup(data: { email: string; username: string; password: string; firstName?: string; lastName?: string }): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/signup', data);
    return response.data.data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/refresh', { refreshToken });
    return response.data.data;
  },
};
