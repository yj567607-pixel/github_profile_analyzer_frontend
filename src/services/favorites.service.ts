import { api } from './api';
import { ApiResponse, Favorite } from '../types';

export const favoritesService = {
  async getFavorites(): Promise<Favorite[]> {
    try {
      const response = await api.get<ApiResponse<Favorite[]>>('/favorites');
      return response.data.data || [];
    } catch {
      return [];
    }
  },

  async addFavorite(data: { githubUsername: string; githubAvatarUrl?: string; note?: string }): Promise<Favorite | null> {
    try {
      const response = await api.post<ApiResponse<Favorite>>('/favorites', data);
      return response.data.data;
    } catch {
      return null;
    }
  },

  async removeFavorite(id: string): Promise<void> {
    try {
      await api.delete(`/favorites/${id}`);
    } catch {
      // ignore
    }
  },

  async checkFavorite(githubUsername: string): Promise<boolean> {
    try {
      const response = await api.get<ApiResponse<boolean>>('/favorites/check', { params: { githubUsername } });
      return response.data.data;
    } catch {
      return false;
    }
  },
};
