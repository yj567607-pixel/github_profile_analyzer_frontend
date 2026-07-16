import { GitHubProfile, GitHubRepo, LanguageStats } from '../types';
import { api } from './api';

export const githubService = {
  async getProfile(username: string): Promise<GitHubProfile> {
    const response = await api.get(`/profile/${username}`);
    return response.data.data;
  },

  async getRepositories(username: string): Promise<GitHubRepo[]> {
    const response = await api.get(`/profile/${username}/repos`);
    return response.data.data;
  },

  async getLanguages(username: string): Promise<LanguageStats> {
    const response = await api.get(`/profile/${username}/languages`);
    return response.data.data;
  },
};
