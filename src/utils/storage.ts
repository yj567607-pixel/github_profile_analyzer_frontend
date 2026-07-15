const TOKEN_KEY = 'gh_analyzer_access_token';
const REFRESH_TOKEN_KEY = 'gh_analyzer_refresh_token';
const THEME_KEY = 'gh_analyzer_theme';

export const storage = {
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string): void => localStorage.setItem(TOKEN_KEY, token),
  removeToken: (): void => localStorage.removeItem(TOKEN_KEY),

  getRefreshToken: (): string | null => localStorage.getItem(REFRESH_TOKEN_KEY),
  setRefreshToken: (token: string): void => localStorage.setItem(REFRESH_TOKEN_KEY, token),
  removeRefreshToken: (): void => localStorage.removeItem(REFRESH_TOKEN_KEY),

  getTheme: (): 'light' | 'dark' => {
    const theme = localStorage.getItem(THEME_KEY);
    return (theme as 'light' | 'dark') || 'dark';
  },
  setTheme: (theme: 'light' | 'dark'): void => localStorage.setItem(THEME_KEY, theme),

  clearAll: (): void => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};
