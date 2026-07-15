import { api } from './api';
import { ApiResponse, SearchHistoryItem } from '../types';

export const searchService = {
  async getHistory(): Promise<SearchHistoryItem[]> {
    try {
      const response = await api.get<ApiResponse<SearchHistoryItem[]>>('/api/search/history');
      return response.data.data || [];
    } catch {
      return [];
    }
  },

  async saveSearch(username: string, success: boolean): Promise<SearchHistoryItem | null> {
    try {
      const response = await api.post<ApiResponse<SearchHistoryItem>>('/api/search/save', { username, success });
      return response.data.data;
    } catch {
      return null;
    }
  },

  async deleteSearch(searchId: string): Promise<void> {
    try {
      await api.delete('/api/search/delete', { params: { searchId } });
    } catch {
      // ignore
    }
  },

  async clearHistory(): Promise<void> {
    try {
      await api.delete('/api/search/clear');
    } catch {
      // ignore
    }
  },
};
